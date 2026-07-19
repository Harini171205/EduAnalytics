import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { useMyStudent, useMyProfile, useAttendance, useMarks, useCoding, useMcq } from "@/lib/academic/hooks";
import { predictPerformance } from "@/lib/academic/predict";
import { PageHeader, StatCard, ChartCard } from "@/components/layout/PageBits";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, TrendingUp, Award, AlertTriangle, CalendarCheck, BookOpen, Brain, Target } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

export const Route = createFileRoute("/_authenticated/student/")({
  component: StudentOverview,
});

function avg(nums: number[]) { return nums.length ? nums.reduce((a,b)=>a+b,0)/nums.length : 0; }

function StudentOverview() {
  const { data: profile } = useMyProfile();
  const { data: student, isLoading: sLoad } = useMyStudent();
  const { data: attendance = [] } = useAttendance(student?.id);
  const { data: marks = [] } = useMarks(student?.id);
  const { data: coding = [] } = useCoding(student?.id);
  const { data: mcq = [] } = useMcq(student?.id);

  const attendancePct = useMemo(() => avg(attendance.map((a: any) => Number(a.percentage) || 0)), [attendance]);
  const internalAvg = useMemo(() => avg(marks.filter((m: any) => m.mark_type === "internal").map((m: any) => Number(m.score))), [marks]);
  const assignmentAvg = useMemo(() => avg(marks.filter((m: any) => m.mark_type === "assignment").map((m: any) => Number(m.score))), [marks]);
  const codingAvg = useMemo(() => avg(coding.map((c: any) => Number(c.score))), [coding]);
  const mcqAvg = useMemo(() => avg(mcq.map((c: any) => Number(c.score))), [mcq]);

  const prediction = useMemo(() => predictPerformance({
    attendance: attendancePct || 0,
    internal: internalAvg || 0,
    assignment: assignmentAvg || 0,
    previousGpa: Number(student?.previous_gpa ?? 0),
    codingScore: codingAvg || 0,
    mcqScore: mcqAvg || 0,
    studyHours: Number(student?.study_hours ?? 0),
    participation: Number(student?.participation ?? 50),
    backlogs: Number(student?.backlogs ?? 0),
  }), [attendancePct, internalAvg, assignmentAvg, codingAvg, mcqAvg, student]);

  const semesterTrend = useMemo(() => {
    const bySem: Record<number, number[]> = {};
    marks.filter((m: any) => m.mark_type === "semester").forEach((m: any) => {
      (bySem[m.semester] ||= []).push(Number(m.score));
    });
    return Object.entries(bySem).map(([sem, vals]) => ({ semester: `Sem ${sem}`, average: +avg(vals).toFixed(1) }));
  }, [marks]);

  const attByChart = attendance.map((a: any) => ({ subject: a.subject.slice(0, 12), percentage: Number(a.percentage) }));

  if (sLoad) return <SkeletonBoard />;

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${profile?.full_name?.split(" ")[0] ?? "Student"} 👋`}
        description={student ? `${student.department} • Year ${student.year} • Semester ${student.semester} • Reg. ${student.register_number}` : "Complete your profile to get started"}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Attendance" value={`${attendancePct.toFixed(0)}%`} icon={<CalendarCheck className="h-5 w-5" />} tone={attendancePct >= 75 ? "success" : "warning"} hint={attendancePct >= 75 ? "Above threshold" : "Below 75% minimum"} />
        <StatCard label="Internal Avg" value={internalAvg.toFixed(1)} icon={<BookOpen className="h-5 w-5" />} tone="primary" hint="Across all subjects" />
        <StatCard label="Predicted CGPA" value={prediction.expectedCgpa} icon={<TrendingUp className="h-5 w-5" />} tone="success" hint={`Grade: ${prediction.predictedGrade}`} />
        <StatCard label="Risk Level" value={prediction.riskLevel} icon={<AlertTriangle className="h-5 w-5" />} tone={prediction.riskLevel === "Low" ? "success" : prediction.riskLevel === "Medium" ? "warning" : "danger"} hint={`${prediction.failureProbability}% failure probability`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border/60">
          <div className="p-5">
            <h3 className="text-base font-semibold">Semester Performance Trend</h3>
            <p className="text-xs text-muted-foreground">Average marks per semester</p>
            <div className="mt-4 h-64">
              {semesterTrend.length ? (
                <ResponsiveContainer>
                  <LineChart data={semesterTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="semester" stroke="var(--color-muted-foreground)" fontSize={12} />
                    <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                    <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                    <Line type="monotone" dataKey="average" stroke="var(--color-primary)" strokeWidth={3} dot={{ r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : <EmptyChart msg="No semester marks yet" />}
            </div>
          </div>
        </Card>

        <Card className="border-border/60">
          <div className="p-5">
            <h3 className="text-base font-semibold">AI Prediction</h3>
            <p className="text-xs text-muted-foreground">Composite performance score</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer>
                <RadialBarChart innerRadius="60%" outerRadius="100%" data={[{ name: "Score", value: prediction.score, fill: "var(--color-primary)" }]} startAngle={90} endAngle={-270}>
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar background dataKey="value" cornerRadius={12} />
                  <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-foreground text-3xl font-bold">
                    {prediction.score.toFixed(0)}
                  </text>
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs">
              <Badge variant="secondary">{prediction.modelUsed}</Badge>
              <span className="text-muted-foreground">Grade: <b>{prediction.predictedGrade}</b></span>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Subject Attendance" description="% present per subject">
          <div className="h-64">
            {attByChart.length ? (
              <ResponsiveContainer>
                <BarChart data={attByChart}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="subject" stroke="var(--color-muted-foreground)" fontSize={11} />
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={12} domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                  <Bar dataKey="percentage" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <EmptyChart msg="No attendance recorded" />}
          </div>
        </ChartCard>

        <Card className="border-border/60 gradient-primary text-primary-foreground shadow-elegant">
          <CardContent className="flex flex-col justify-between gap-4 p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary-foreground/15 p-2"><Brain className="h-5 w-5" /></div>
              <h3 className="text-lg font-semibold">Your AI Snapshot</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <MiniStat icon={<Award className="h-4 w-4" />} label="Grade" value={prediction.predictedGrade} />
              <MiniStat icon={<Target className="h-4 w-4" />} label="Expected CGPA" value={String(prediction.expectedCgpa)} />
              <MiniStat icon={<GraduationCap className="h-4 w-4" />} label="Credits" value={String(student?.credits_earned ?? 0)} />
              <MiniStat icon={<AlertTriangle className="h-4 w-4" />} label="Backlogs" value={String(student?.backlogs ?? 0)} />
            </div>
            <p className="text-xs text-primary-foreground/80">
              Predictions update in real time as your marks and attendance change.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MiniStat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg bg-primary-foreground/10 p-3 backdrop-blur">
      <div className="flex items-center gap-2 text-xs opacity-80">{icon}{label}</div>
      <div className="mt-1 text-xl font-bold">{value}</div>
    </div>
  );
}

function EmptyChart({ msg }: { msg: string }) {
  return <div className="flex h-full items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">{msg}</div>;
}

function SkeletonBoard() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-10 w-72" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24" />)}
      </div>
      <Skeleton className="h-80" />
    </div>
  );
}
