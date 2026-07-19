import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { PageHeader, ChartCard } from "@/components/layout/PageBits";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, Legend } from "recharts";

export const Route = createFileRoute("/_authenticated/admin/analytics")({ component: Page });

function Page() {
  const { data: preds = [] } = useQuery({ queryKey: ["adm-preds"], queryFn: async () => (await api.get("/recommendations/predictions")).data?.predictions ?? [] });
  const { data: marks = [] } = useQuery({ queryKey: ["adm-marks"], queryFn: async () => (await api.get("/results/marks")).data?.marks ?? [] });

  const risk = ["Low", "Medium", "High"].map(r => ({ name: r, value: preds.filter((p: any) => p.risk_level === r).length }));
  const bySem: Record<number, number[]> = {};
  marks.filter((m: any) => m.mark_type === "semester").forEach((m: any) => { (bySem[m.semester] ||= []).push(Number(m.score)); });
  const semAvg = Object.entries(bySem).map(([s, v]) => ({ sem: `Sem ${s}`, avg: +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) }));

  return (
    <div className="space-y-6">
      <PageHeader title="Institution Analytics" description="Aggregated insights across all students" />
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Institution-wide Risk Distribution">
          <div className="h-72">
            <ResponsiveContainer><PieChart>
              <Pie data={risk} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} label>
                <Cell fill="var(--color-success)" /><Cell fill="var(--color-warning)" /><Cell fill="var(--color-destructive)" />
              </Pie><Legend /><Tooltip />
            </PieChart></ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Semester Average Marks">
          <div className="h-72">
            <ResponsiveContainer><BarChart data={semAvg}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="sem" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
              <Bar dataKey="avg" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
            </BarChart></ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
