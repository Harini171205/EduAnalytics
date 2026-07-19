import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, ChartCard } from "@/components/layout/PageBits";
import { useMyStudent, useAttendance } from "@/lib/academic/hooks";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from "recharts";

export const Route = createFileRoute("/_authenticated/student/attendance")({ component: AttendancePage });

function AttendancePage() {
  const { data: student } = useMyStudent();
  const { data: attendance = [] } = useAttendance(student?.id);
  const chart = attendance.map((a: any) => ({ subject: a.subject, percentage: Number(a.percentage) }));

  return (
    <div className="space-y-6">
      <PageHeader title="Attendance" description="Track your presence across subjects (75% required)" />
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Subject-wise Attendance" description="Red line = 75% required minimum">
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={chart}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="subject" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                <ReferenceLine y={75} stroke="var(--color-destructive)" strokeDasharray="4 4" />
                <Bar dataKey="percentage" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <Card className="border-border/60">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead><TableHead>Present</TableHead><TableHead>Total</TableHead><TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendance.length ? attendance.map((a: any) => (
                  <TableRow key={a.id}>
                    <TableCell className="font-medium">{a.subject}</TableCell>
                    <TableCell>{a.present}</TableCell>
                    <TableCell>{a.total}</TableCell>
                    <TableCell>
                      <Badge variant={Number(a.percentage) >= 75 ? "secondary" : "destructive"}>
                        {Number(a.percentage).toFixed(1)}%
                      </Badge>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={4} className="py-8 text-center text-sm text-muted-foreground">No attendance yet</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
