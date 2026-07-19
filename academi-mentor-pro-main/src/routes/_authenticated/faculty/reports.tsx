import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { PageHeader, StatCard, ChartCard } from "@/components/layout/PageBits";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Users, BookOpen, TrendingUp } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/faculty/reports")({ component: Page });

function Page() {
  const { data: students = [] } = useQuery({ queryKey: ["r-students"], queryFn: async () => (await api.get("/students")).data?.students ?? [] });
  const { data: marks = [] } = useQuery({ queryKey: ["r-marks"], queryFn: async () => (await api.get("/results/marks")).data?.marks ?? [] });

  const bySem: Record<number, number[]> = {};
  marks.filter((m: any) => m.mark_type === "semester").forEach((m: any) => {
    (bySem[m.semester] ||= []).push(Number(m.score));
  });
  const chart = Object.entries(bySem).map(([s, v]) => ({ semester: `Sem ${s}`, avg: +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) }));

  const exportCsv = () => {
    const rows = [["Register No", "Department", "Year", "Semester", "GPA", "Backlogs"]];
    students.forEach((s: any) => rows.push([s.register_number, s.department, s.year, s.semester, s.previous_gpa, s.backlogs]));
    const csv = rows.map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "students-report.csv"; a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV downloaded");
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Reports" description="Generate & export institutional reports"
        action={<Button onClick={exportCsv}><Download className="mr-2 h-4 w-4" />Export CSV</Button>}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Students" value={students.length} icon={<Users className="h-5 w-5" />} tone="primary" />
        <StatCard label="Marks Records" value={marks.length} icon={<BookOpen className="h-5 w-5" />} />
        <StatCard label="Departments" value={new Set(students.map((s: any) => s.department)).size} icon={<TrendingUp className="h-5 w-5" />} />
      </div>
      <ChartCard title="Semester Average Marks" description="Institution-wide performance per semester">
        <div className="h-72">
          <ResponsiveContainer>
            <BarChart data={chart}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="semester" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
              <Bar dataKey="avg" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>
      <Card className="border-border/60"><CardContent className="p-6">
        <div className="flex items-center gap-3"><FileText className="h-5 w-5 text-primary" /><h3 className="font-semibold">Available exports</h3></div>
        <p className="mt-2 text-sm text-muted-foreground">Students CSV is downloadable above. PDF and Excel report generation can be added on demand.</p>
      </CardContent></Card>
    </div>
  );
}
