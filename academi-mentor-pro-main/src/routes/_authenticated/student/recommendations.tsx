import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { PageHeader } from "@/components/layout/PageBits";
import { useMyStudent, useAttendance, useMarks, useCoding, useMcq } from "@/lib/academic/hooks";
import { generateRecommendations } from "@/lib/academic/recommend";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Sparkles, Youtube, BookOpen, Code2, GraduationCap, FileText, Lightbulb } from "lucide-react";

export const Route = createFileRoute("/_authenticated/student/recommendations")({ component: Page });

const avg = (n: number[]) => n.length ? n.reduce((a, b) => a + b, 0) / n.length : 0;
const iconFor = (t: string) => ({ YouTube: Youtube, GeeksforGeeks: Code2, NPTEL: GraduationCap, LeetCode: Code2, HackerRank: Code2, PDF: FileText, Tips: Lightbulb }[t] ?? BookOpen);

function Page() {
  const { data: student } = useMyStudent();
  const { data: attendance = [] } = useAttendance(student?.id);
  const { data: marks = [] } = useMarks(student?.id);
  const { data: coding = [] } = useCoding(student?.id);
  const { data: mcq = [] } = useMcq(student?.id);

  const recs = useMemo(() => {
    const scores = new Map<string, number[]>();
    marks.filter((m: any) => m.mark_type === "internal").forEach((m: any) => {
      const arr = scores.get(m.subject) ?? []; arr.push(Number(m.score)); scores.set(m.subject, arr);
    });
    coding.forEach((c: any) => { const arr = scores.get(c.topic) ?? []; arr.push(Number(c.score)); scores.set(c.topic, arr); });
    mcq.forEach((c: any) => { const arr = scores.get(c.topic) ?? []; arr.push(Number(c.score)); scores.set(c.topic, arr); });
    const subjectScores = Array.from(scores.entries()).map(([subject, vals]) => ({ subject, score: avg(vals) }));
    const attPct = avg(attendance.map((a: any) => Number(a.percentage)));
    return generateRecommendations(subjectScores, attPct);
  }, [marks, coding, mcq, attendance]);

  return (
    <div className="space-y-6">
      <PageHeader title="Personalized Recommendations" description="Curated resources for your weak areas — powered by rule-based AI" />
      {recs.length === 0 ? (
        <Card className="border-border/60"><CardContent className="p-12 text-center">
          <Sparkles className="mx-auto h-10 w-10 text-primary" />
          <h3 className="mt-4 text-lg font-semibold">You're doing great!</h3>
          <p className="mt-1 text-sm text-muted-foreground">No weak areas detected. Keep it up.</p>
        </CardContent></Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recs.map((r, i) => {
            const Icon = iconFor(r.type);
            return (
              <Card key={i} className="group border-border/60 transition-shadow hover:shadow-elegant">
                <CardContent className="flex h-full flex-col gap-3 p-5">
                  <div className="flex items-center justify-between">
                    <div className="gradient-primary flex h-9 w-9 items-center justify-center rounded-lg text-primary-foreground">
                      <Icon className="h-4 w-4" />
                    </div>
                    <Badge variant="secondary">{r.type}</Badge>
                  </div>
                  <div>
                    <div className="text-xs font-medium uppercase text-muted-foreground">{r.subject}</div>
                    <h3 className="mt-1 font-semibold leading-snug">{r.title}</h3>
                  </div>
                  <p className="flex-1 text-xs text-muted-foreground">{r.reason}</p>
                  <Button asChild size="sm" className="mt-auto w-full">
                    <a href={r.url} target="_blank" rel="noreferrer">Open resource <ExternalLink className="ml-1 h-3 w-3" /></a>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
