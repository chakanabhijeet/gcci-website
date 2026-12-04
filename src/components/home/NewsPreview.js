import Link from "next/link";
import { CalendarDays } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { news } from "@/data/home";

export default function NewsPreview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Latest Updates" title="News" description="Learning from Japanese excellence to drive global growth and continuous improvement." />
      <div className="grid gap-6 lg:grid-cols-3">
        {news.map((n, i) => (
          <Reveal key={n.title} delay={i * 0.07} className={i === 0 ? "lg:col-span-2" : ""}>
            <Card className="h-full transition-all hover:-translate-y-1 hover:shadow-lg">
              <CardContent className="flex h-full flex-col gap-3 pt-6">
                <Badge variant="secondary" className="w-fit gap-1"><CalendarDays className="size-3" />{n.date}</Badge>
                <h3 className="text-lg font-semibold leading-snug">{n.title}</h3>
                <p className="flex-1 text-sm text-muted-foreground">{n.text}</p>
                <Link href="/news" className="text-sm font-medium text-blue-600 dark:text-blue-400">Read more →</Link>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}