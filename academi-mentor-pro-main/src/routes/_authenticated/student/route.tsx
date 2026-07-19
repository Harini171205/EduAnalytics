import { createFileRoute, Outlet, Navigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { DashboardShell, type NavItem } from "@/components/layout/DashboardShell";
import { LayoutDashboard, User, CalendarCheck, BookOpen, Code2, ListChecks, Brain, Sparkles, Trophy, TrendingUp } from "lucide-react";
import { Loader2 } from "lucide-react";

const NAV: NavItem[] = [
  { label: "Overview", to: "/student", icon: LayoutDashboard },
  { label: "Profile", to: "/student/profile", icon: User },
  { label: "Attendance", to: "/student/attendance", icon: CalendarCheck },
  { label: "Marks", to: "/student/marks", icon: BookOpen },
  { label: "Coding Scores", to: "/student/coding", icon: Code2 },
  { label: "MCQ Scores", to: "/student/mcq", icon: ListChecks },
  { label: "AI Prediction", to: "/student/ai", icon: Brain },
  { label: "Recommendations", to: "/student/recommendations", icon: Sparkles },
  { label: "Leaderboard", to: "/student/leaderboard", icon: Trophy },
  { label: "Analytics", to: "/student/analytics", icon: TrendingUp },
];

export const Route = createFileRoute("/_authenticated/student")({
  component: StudentLayout,
});

function StudentLayout() {
  const { role, loading } = useAuth();
  if (loading) return <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (role && role !== "student") return <Navigate to="/" />;
  return (
    <DashboardShell title="Student" roleLabel="Student Portal" navItems={NAV}>
      <Outlet />
    </DashboardShell>
  );
}
