import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, ChartCard } from "@/components/layout/PageBits";
import { useMyStudent, useMarks } from "@/lib/academic/hooks";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export const Route = createFileRoute("/_authenticated/student/marks")({ component: MarksPage });

function MarksPage() {
  const { data: student } = useMyStudent();
  const { data: marks = [] } = useMarks(student?.id);

  const tabs = [
    { value: "semester", label: "Semester" },
    { value: "internal", label: "Internal" },
    { value: "assignment", label: "Assignment" },
  ] as const;

  return (
    <div className="space-y-6">
      <PageHeader title="Marks" description="Semester, internal & assignment scores" />
      <Tabs defaultValue="semester">
        <TabsList>{tabs.map(t => <TabsTrigger key={t.value} value={t.value}>{t.label}</TabsTrigger>)}</TabsList>
        {tabs.map(t => {
          const rows = marks.filter((m: any) => m.mark_type === t.value);
          const chart = rows.map((r: any) => ({ subject: r.subject, score: Number(r.score) }));
          return (
            <TabsContent key={t.value} value={t.value} className="mt-4">
              <div className="grid gap-6 lg:grid-cols-2">
                <ChartCard title={`${t.label} Marks`}>
                  <div className="h-64">
                    <ResponsiveContainer>
                      <BarChart data={chart}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis dataKey="subject" stroke="var(--color-muted-foreground)" fontSize={11} />
                        <YAxis stroke="var(--color-muted-foreground)" fontSize={12} domain={[0, 100]} />
                        <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                        <Bar dataKey="score" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </ChartCard>
                <Card className="border-border/60">
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader><TableRow><TableHead>Subject</TableHead><TableHead>Score</TableHead><TableHead>Max</TableHead><TableHead>Semester</TableHead></TableRow></TableHeader>
                      <TableBody>
                        {rows.length ? rows.map((m: any) => (
                          <TableRow key={m.id}>
                            <TableCell className="font-medium">{m.subject}</TableCell>
                            <TableCell>{Number(m.score).toFixed(1)}</TableCell>
                            <TableCell>{Number(m.max_score).toFixed(0)}</TableCell>
                            <TableCell>{m.semester}</TableCell>
                          </TableRow>
                        )) : <TableRow><TableCell colSpan={4} className="py-8 text-center text-sm text-muted-foreground">No {t.label.toLowerCase()} marks</TableCell></TableRow>}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
