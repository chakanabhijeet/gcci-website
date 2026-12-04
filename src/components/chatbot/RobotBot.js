import { useId } from "react";

const SKIN = "#60a5fa";
const LINE = "#ffffff";

// One finger of the waving hand. It flutters together with the arm while waving.
function Finger({ x, h, wave, amp }) {
  const cx = x + 1.8;
  const r = (a) => `${a} ${cx} 48`;
  return (
    <rect x={x} y={48 - h} width="3.6" height={h} rx="1.8" fill={SKIN} stroke={LINE} strokeWidth="1.4">
      {wave && (
        <animateTransform
          attributeName="transform"
          type="rotate"
          values={[0, amp, -amp / 1.6, amp, -amp / 1.6, amp, 0, 0].map(r).join(";")}
          keyTimes="0;0.08;0.16;0.24;0.32;0.4;0.5;1"
          dur="4s"
          repeatCount="indefinite"
        />
      )}
    </rect>
  );
}

export default function RobotBot({ className = "size-12", wave = true, float = true, online = false }) {
  const gid = `bot${useId().replace(/:/g, "")}`;
  const body = { fill: `url(#${gid})`, stroke: LINE, strokeWidth: 2.5 };

  return (
    <svg viewBox="0 0 120 120" className={`${className} overflow-visible`} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#0891b2" />
        </linearGradient>
      </defs>

      <g>
        {float && (
          <animateTransform attributeName="transform" type="translate" values="0 0; 0 -4; 0 0" dur="3s" repeatCount="indefinite" />
        )}

        {/* antenna */}
        <line x1="60" y1="24" x2="60" y2="13" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
        <circle cx="60" cy="9" r="5.5" fill="#22d3ee" stroke={LINE} strokeWidth="2">
          <animate attributeName="opacity" values="1;0.25;1" dur="1.4s" repeatCount="indefinite" />
        </circle>

        {/* ears */}
        <rect x="21" y="38" width="9" height="17" rx="4.5" fill={SKIN} stroke={LINE} strokeWidth="2" />
        <rect x="90" y="38" width="9" height="17" rx="4.5" fill={SKIN} stroke={LINE} strokeWidth="2" />

        {/* left arm (resting) with hand */}
        <g transform="rotate(-12 36 80)">
          <rect x="24" y="78" width="12" height="24" rx="6" {...body} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={23.8 + i * 3.1} y="106" width="2.6" height="7" rx="1.3" fill={SKIN} stroke={LINE} strokeWidth="1.2" />
          ))}
          <rect x="23" y="98" width="14" height="10" rx="4" fill={SKIN} stroke={LINE} strokeWidth="1.6" />
        </g>

        {/* body */}
        <rect x="36" y="74" width="48" height="35" rx="14" {...body} />
        <circle cx="60" cy="91" r="6.5" fill={LINE} opacity="0.9" />
        <circle cx="60" cy="91" r="3" fill="#2563eb" />

        {/* head */}
        <rect x="28" y="24" width="64" height="47" rx="18" {...body} />
        <rect x="35" y="31" width="50" height="32" rx="12" fill="#0f172a" />
        <ellipse cx="50" cy="45" rx="4.8" ry="5.5" fill="#22d3ee">
          <animate attributeName="ry" values="5.5;5.5;0.6;5.5;5.5" keyTimes="0;0.9;0.94;0.98;1" dur="4s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="70" cy="45" rx="4.8" ry="5.5" fill="#22d3ee">
          <animate attributeName="ry" values="5.5;5.5;0.6;5.5;5.5" keyTimes="0;0.9;0.94;0.98;1" dur="4s" repeatCount="indefinite" />
        </ellipse>
        <path d="M52 54 Q60 60 68 54" fill="none" stroke="#22d3ee" strokeWidth="2.6" strokeLinecap="round" />

        {/* right arm: raised, waving hello, with fingers */}
        <g transform="rotate(30 84 82)">
          <g>
            {wave && (
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="0 84 82; 28 84 82; -12 84 82; 28 84 82; -12 84 82; 28 84 82; -12 84 82; 28 84 82; 0 84 82; 0 84 82"
                keyTimes="0; 0.06; 0.12; 0.18; 0.24; 0.30; 0.36; 0.42; 0.5; 1"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
            {/* arm */}
            <rect x="78" y="56" width="12" height="28" rx="6" {...body} />
            {/* thumb */}
            <rect x="68" y="48" width="9" height="4.4" rx="2.2" fill={SKIN} stroke={LINE} strokeWidth="1.4" transform="rotate(-35 76 52)" />
            {/* fingers */}
            <Finger x={75.2} h={10} wave={wave} amp={12} />
            <Finger x={79.8} h={13} wave={wave} amp={9} />
            <Finger x={84.4} h={14} wave={wave} amp={7} />
            <Finger x={89} h={12} wave={wave} amp={9} />
            {/* palm */}
            <rect x="75" y="44" width="18" height="14" rx="6" fill={SKIN} stroke={LINE} strokeWidth="1.8" />
            <circle cx="84" cy="51.5" r="2.2" fill={LINE} opacity="0.8" />
          </g>
        </g>

        {/* online status badge on the body corner */}
        {online && (
          <g>
            <circle cx="83" cy="104" r="6" fill="#34d399" opacity="0.5">
              <animate attributeName="r" values="6;10;6" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="83" cy="104" r="6" fill="#34d399" stroke={LINE} strokeWidth="2.5" />
          </g>
        )}
      </g>
    </svg>
  );
}