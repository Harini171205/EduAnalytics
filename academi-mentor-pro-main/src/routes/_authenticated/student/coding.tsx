import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, ChartCard } from "@/components/layout/PageBits";
import { useMyStudent, useCoding } from "@/lib/academic/hooks";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

export const Route = createFileRoute("/_authenticated/student/coding")({ component: Page });

function Page() {
  const { data: student } = useMyStudent();
  const { data: scores = [] } = useCoding(student?.id);
  const chart = scores.map((s: any) => ({ topic: s.topic, score: Number(s.score) }));
  return (
    <div className="space-y-6">
      <PageHeader title="Coding Scores" description="Topic-wise coding performance" />
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Coding Skills Radar">
          <div className="h-72">
            {chart.length ? (
              <ResponsiveContainer>
                <RadarChart data={chart}>
                  <PolarGrid stroke="var(--color-border)" />
                  <PolarAngleAxis dataKey="topic" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} />
                  <PolarRadiusAxis domain={[0, 100]} tick={{ fill: "var(--color-muted-foreground)", fontSize: 10 }} />
                  <Radar dataKey="score" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.4} />
                </RadarChart>
              </ResponsiveContainer>
            ) : <div className="flex h-full items-center justify-center text-sm text-muted-foreground">No coding scores yet</div>}
          </div>
        </ChartCard>
        <Card className="border-border/60">
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead>Topic</TableHead><TableHead>Score</TableHead><TableHead>Max</TableHead></TableRow></TableHeader>
              <TableBody>
                {scores.length ? scores.map((s: any) => (
                  <TableRow key={s.id}><TableCell className="font-medium">{s.topic}</TableCell><TableCell>{Number(s.score).toFixed(1)}</TableCell><TableCell>{Number(s.max_score).toFixed(0)}</TableCell></TableRow>
                )) : <TableRow><TableCell colSpan={3} className="py-8 text-center text-sm text-muted-foreground">No scores</TableCell></TableRow>}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
