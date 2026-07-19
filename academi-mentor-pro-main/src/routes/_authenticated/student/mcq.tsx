import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, ChartCard } from "@/components/layout/PageBits";
import { useMyStudent, useMcq } from "@/lib/academic/hooks";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export const Route = createFileRoute("/_authenticated/student/mcq")({ component: Page });

function Page() {
  const { data: student } = useMyStudent();
  const { data: scores = [] } = useMcq(student?.id);
  const chart = scores.map((s: any) => ({ topic: s.topic, score: Number(s.score) }));
  return (
    <div className="space-y-6">
      <PageHeader title="MCQ Scores" description="Assessment scores across topics" />
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="MCQ Performance">
          <div className="h-72">
            {chart.length ? (
              <ResponsiveContainer>
                <BarChart data={chart}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="topic" stroke="var(--color-muted-foreground)" fontSize={11} />
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={12} domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                  <Bar dataKey="score" fill="var(--color-chart-3)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <div className="flex h-full items-center justify-center text-sm text-muted-foreground">No MCQ scores yet</div>}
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
