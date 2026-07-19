import { createFileRoute, Outlet, Navigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { DashboardShell, type NavItem } from "@/components/layout/DashboardShell";
import { LayoutDashboard, Users, ClipboardEdit, CalendarCheck, Code2, ListChecks, AlertTriangle, FileBarChart, Loader2 } from "lucide-react";

const NAV: NavItem[] = [
  { label: "Overview", to: "/faculty", icon: LayoutDashboard },
  { label: "Students", to: "/faculty/students", icon: Users },
  { label: "Attendance", to: "/faculty/attendance", icon: CalendarCheck },
  { label: "Marks Entry", to: "/faculty/marks", icon: ClipboardEdit },
  { label: "Coding Scores", to: "/faculty/coding", icon: Code2 },
  { label: "MCQ Scores", to: "/faculty/mcq", icon: ListChecks },
  { label: "At-Risk Students", to: "/faculty/at-risk", icon: AlertTriangle },
  { label: "Reports", to: "/faculty/reports", icon: FileBarChart },
];

export const Route = createFileRoute("/_authenticated/faculty")({
  component: FacultyLayout,
});

function FacultyLayout() {
  const { role, loading } = useAuth();
  if (loading) return <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (role && role !== "faculty") return <Navigate to="/" />;
  return (
    <DashboardShell title="Faculty" roleLabel="Faculty Portal" navItems={NAV}>
      <Outlet />
    </DashboardShell>
  );
}
