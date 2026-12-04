import { NextResponse } from "next/server";
import { knowledgeBase } from "@/data/chatbot";

const MODELS = [process.env.GEMINI_MODEL || "gemini-3.5-flash-lite", "gemini-flash-latest"];
const DEV = process.env.NODE_ENV !== "production";
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 15;
}

const fail = (msg, status, detail) =>
  NextResponse.json({ error: msg, ...(DEV && detail ? { detail } : {}) }, { status });

// Clean, alternating user/model turns that start and end with "user"
function buildHistory(messages) {
  const turns = [];
  for (const m of messages) {
    if (!m || typeof m.content !== "string" || !m.content.trim()) continue;
    if (m.role !== "user" && m.role !== "assistant") continue;
    const role = m.role === "user" ? "user" : "model";
    const text = m.content.trim().slice(0, 1000);
    const last = turns[turns.length - 1];
    if (last && last.role === role) last.parts[0].text += `\n${text}`;
    else turns.push({ role, parts: [{ text }] });
  }
  const recent = turns.slice(-10);
  while (recent.length && recent[0].role !== "user") recent.shift();
  return recent;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function POST(req) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    console.error("[chat] GEMINI_API_KEY is missing. Check .env.local and restart the server.");
    return fail("The chatbot is not configured yet.", 500);
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) return fail("Too many messages. Please wait a minute and try again.", 429);

  let body;
  try { body = await req.json(); } catch { return fail("Invalid request.", 400); }

  const history = buildHistory(Array.isArray(body?.messages) ? body.messages : []);
  if (!history.length || history[history.length - 1].role !== "user") return fail("Invalid request.", 400);

  const payload = JSON.stringify({
    systemInstruction: { parts: [{ text: knowledgeBase }] },
    contents: history,
    generationConfig: { temperature: 0.4, maxOutputTokens: 2048 },
  });

  const tried = []; // every failure, so nothing is hidden

  for (const model of MODELS) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      const t0 = Date.now();
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": key },
          body: payload,
          signal: AbortSignal.timeout(25_000),
        });
        const data = await res.json().catch(() => ({}));
        console.log(`[chat] ${model} attempt ${attempt} -> ${res.status} in ${Date.now() - t0}ms`);

        if (res.ok) {
          const reply = data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
          if (reply) return NextResponse.json({ reply });
          console.error(`[chat] Empty reply. finishReason=${data.candidates?.[0]?.finishReason} blockReason=${data.promptFeedback?.blockReason}`);
          return NextResponse.json({ reply: "I couldn't put an answer together. Could you rephrase your question?" });
        }

        const msg = `${model} -> ${res.status}: ${data?.error?.message || "unknown error"}`;
        tried.push(msg);
        console.error("[chat] Gemini error:", msg);

        if (res.status === 429) return fail("The assistant is busy right now. Please try again in a minute.", 429, tried.join(" | "));
        if (res.status === 404) break; // model unavailable: try the next one
        if ([500, 503, 504].includes(res.status)) { await sleep(800); continue; } // temporary: retry
        return fail("The assistant is temporarily unavailable. Please try again shortly or contact our team.", 502, tried.join(" | "));
      } catch (err) {
        const msg = `${model} -> ${err?.name}: ${err?.message} ${err?.cause?.code || ""} (${Date.now() - t0}ms)`;
        tried.push(msg);
        console.error("[chat] Request failed:", msg);
        if (err?.name === "TimeoutError" || err?.name === "AbortError") continue;
        break;
      }
    }
  }
  return fail("The assistant didn't respond in time. Please try again.", 504, tried.join(" | "));
}