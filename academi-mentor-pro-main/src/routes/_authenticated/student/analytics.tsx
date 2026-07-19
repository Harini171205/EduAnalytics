import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { PageHeader, ChartCard } from "@/components/layout/PageBits";
import { useMyStudent, useAttendance, useMarks, useCoding, useMcq } from "@/lib/academic/hooks";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area, BarChart, Bar, Legend } from "recharts";

export const Route = createFileRoute("/_authenticated/student/analytics")({ component: Page });

const avg = (n: number[]) => n.length ? n.reduce((a,b)=>a+b,0)/n.length : 0;

function Page() {
  const { data: student } = useMyStudent();
  const { data: attendance = [] } = useAttendance(student?.id);
  const { data: marks = [] } = useMarks(student?.id);
  const { data: coding = [] } = useCoding(student?.id);
  const { data: mcq = [] } = useMcq(student?.id);

  const semData = useMemo(() => {
    const bySem: Record<number, { internal: number[]; semester: number[]; assignment: number[] }> = {};
    marks.forEach((m: any) => {
      const s = m.semester;
      bySem[s] ||= { internal: [], semester: [], assignment: [] };
      bySem[s][m.mark_type as "internal"|"semester"|"assignment"].push(Number(m.score));
    });
    return Object.entries(bySem).map(([s, v]) => ({
      semester: `Sem ${s}`,
      internal: +avg(v.internal).toFixed(1),
      semesterEnd: +avg(v.semester).toFixed(1),
      assignment: +avg(v.assignment).toFixed(1),
    }));
  }, [marks]);

  const consolidated = [
    { area: "Attendance", value: +avg(attendance.map((a: any) => Number(a.percentage))).toFixed(1) },
    { area: "Internal", value: +avg(marks.filter((m: any)=>m.mark_type==="internal").map((m: any)=>Number(m.score))).toFixed(1) },
    { area: "Assignment", value: +avg(marks.filter((m: any)=>m.mark_type==="assignment").map((m: any)=>Number(m.score))).toFixed(1) },
    { area: "Coding", value: +avg(coding.map((c: any) => Number(c.score))).toFixed(1) },
    { area: "MCQ", value: +avg(mcq.map((c: any) => Number(c.score))).toFixed(1) },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Performance Analytics" description="Deep-dive into your academic growth" />
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Semester Comparison" description="Internal vs Semester vs Assignment averages">
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={semData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="semester" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                <Legend />
                <Bar dataKey="internal" fill="var(--color-chart-1)" radius={[6,6,0,0]} />
                <Bar dataKey="semesterEnd" fill="var(--color-chart-2)" radius={[6,6,0,0]} />
                <Bar dataKey="assignment" fill="var(--color-chart-3)" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Performance Growth" description="Overall trajectory across semesters">
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={semData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.7} />
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="semester" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                <Area type="monotone" dataKey="semesterEnd" stroke="var(--color-primary)" fill="url(#g1)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="All Areas Snapshot">
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={consolidated} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis type="number" domain={[0, 100]} stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis type="category" dataKey="area" stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                <Bar dataKey="value" fill="var(--color-primary)" radius={[0,6,6,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Attendance Trend" description="Per subject">
          <div className="h-72">
            <ResponsiveContainer>
              <LineChart data={attendance.map((a: any) => ({ subject: a.subject, pct: Number(a.percentage) }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="subject" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                <Line type="monotone" dataKey="pct" stroke="var(--color-chart-3)" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
