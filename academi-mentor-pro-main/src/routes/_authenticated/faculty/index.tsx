import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { PageHeader, StatCard, ChartCard } from "@/components/layout/PageBits";
import { Users, AlertTriangle, TrendingUp, GraduationCap } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

export const Route = createFileRoute("/_authenticated/faculty/")({ component: Page });

function Page() {
  const { data: students = [] } = useQuery({
    queryKey: ["all-students"],
    queryFn: async () => (await api.get("/students")).data?.students ?? [],
  });
  const { data: preds = [] } = useQuery({
    queryKey: ["all-preds"],
    queryFn: async () => (await api.get("/recommendations/predictions")).data?.predictions ?? [],
  });

  const totalStudents = students.length;
  const atRisk = preds.filter((p: any) => p.risk_level !== "Low").length;
  const avgCgpa = preds.length ? preds.reduce((a: number, p: any) => a + Number(p.expected_cgpa), 0) / preds.length : 0;

  const deptDist = students.reduce((acc: Record<string, number>, s: any) => {
    acc[s.department] = (acc[s.department] || 0) + 1;
    return acc;
  }, {});
  const deptData = Object.entries(deptDist).map(([name, value]) => ({ name, value }));

  const riskData = ["Low", "Medium", "High"].map((r) => ({ name: r, value: preds.filter((p: any) => p.risk_level === r).length }));

  return (
    <div className="space-y-6">
      <PageHeader title="Faculty Dashboard" description="Manage students, marks, and identify at-risk learners" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Students" value={totalStudents} icon={<Users className="h-5 w-5" />} tone="primary" />
        <StatCard label="At Risk" value={atRisk} icon={<AlertTriangle className="h-5 w-5" />} tone="danger" hint="Medium + High risk" />
        <StatCard label="Avg Predicted CGPA" value={avgCgpa.toFixed(2)} icon={<TrendingUp className="h-5 w-5" />} tone="success" />
        <StatCard label="Departments" value={Object.keys(deptDist).length} icon={<GraduationCap className="h-5 w-5" />} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Students by Department">
          <div className="h-72">
            {deptData.length ? <ResponsiveContainer><PieChart>
              <Pie data={deptData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} label>
                {deptData.map((_, i) => <Cell key={i} fill={`var(--color-chart-${(i % 5) + 1})`} />)}
              </Pie><Legend /><Tooltip />
            </PieChart></ResponsiveContainer> : <Empty />}
          </div>
        </ChartCard>
        <ChartCard title="Risk Distribution">
          <div className="h-72">
            {preds.length ? <ResponsiveContainer><BarChart data={riskData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                <Cell fill="var(--color-success)" /><Cell fill="var(--color-warning)" /><Cell fill="var(--color-destructive)" />
              </Bar>
            </BarChart></ResponsiveContainer> : <Empty />}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}

const Empty = () => <div className="flex h-full items-center justify-center text-sm text-muted-foreground">No data yet</div>;
