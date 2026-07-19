import { useQuery } from "@tanstack/react-query";
import api from "../lib/api";
import { PageHeader, StatCard, ChartCard } from "../components/layout/PageBits";
import { Users, GraduationCap, Building2, BookMarked } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { Container, Box, Typography } from "@mui/material";

export default function AdminDashboard() {
    const { data: students = [] } = useQuery({ queryKey: ["a-students"], queryFn: async () => (await api.get("/students")).data?.students ?? [] });
    const { data: subjects = [] } = useQuery({ queryKey: ["a-subjects"], queryFn: async () => (await api.get("/courses/subjects")).data?.subjects ?? [] });
    const { data: roles = [] } = useQuery({ queryKey: ["a-roles"], queryFn: async () => (await api.get("/users/roles")).data?.roles ?? [] });

    const depts = students.reduce((a: Record<string, number>, s: any) => ({ ...a, [s.department]: (a[s.department] || 0) + 1 }), {});
    const facultyCount = roles.filter((r: any) => r.role === "faculty").length;

    return (
        <Container maxWidth="xl" sx={{ py: 6 }}>
            <Box sx={{ mb: 6 }}>
                <Typography variant="h3" sx={{ fontWeight: 'bold' }}>Institution Overview</Typography>
                <Typography variant="subtitle1" color="text.secondary">Complete administrative view of the institution</Typography>
            </Box>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard label="Students" value={students.length} icon={<Users className="h-5 w-5" />} tone="primary" />
                <StatCard label="Faculty" value={facultyCount} icon={<GraduationCap className="h-5 w-5" />} tone="success" />
                <StatCard label="Departments" value={Object.keys(depts).length} icon={<Building2 className="h-5 w-5" />} />
                <StatCard label="Subjects" value={subjects.length} icon={<BookMarked className="h-5 w-5" />} tone="warning" />
            </div>

            <div className="grid gap-6 lg:grid-cols-2 mt-6">
                <ChartCard title="Students by Department">
                    <div className="h-72">
                        <ResponsiveContainer><PieChart>
                            <Pie data={Object.entries(depts).map(([name, value]) => ({ name, value }))} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} label>
                                {Object.keys(depts).map((_, i) => <Cell key={i} fill={`var(--color-chart-${(i % 5) + 1})`} />)}
                            </Pie><Legend /><Tooltip />
                        </PieChart></ResponsiveContainer>
                    </div>
                </ChartCard>

                <ChartCard title="Subjects per Semester">
                    <div className="h-72">
                        <ResponsiveContainer><BarChart data={Object.entries(subjects.reduce((a: any, s: any) => ({ ...a, [s.semester]: (a[s.semester] || 0) + 1 }), {})).map(([sem, count]) => ({ sem: `Sem ${sem}`, count }))}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                            <XAxis dataKey="sem" stroke="var(--color-muted-foreground)" fontSize={12} />
                            <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                            <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                            <Bar dataKey="count" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
                        </BarChart></ResponsiveContainer>
                    </div>
                </ChartCard>
            </div>
        </Container>
    );
}
