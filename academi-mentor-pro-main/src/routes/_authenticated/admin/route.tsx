import { createFileRoute, Outlet, Navigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { DashboardShell, type NavItem } from "@/components/layout/DashboardShell";
import { LayoutDashboard, Users, GraduationCap, Building2, BookMarked, BarChart3, Loader2 } from "lucide-react";

const NAV: NavItem[] = [
  { label: "Overview", to: "/admin", icon: LayoutDashboard },
  { label: "Students", to: "/admin/students", icon: Users },
  { label: "Faculty", to: "/admin/faculty", icon: GraduationCap },
  { label: "Departments", to: "/admin/departments", icon: Building2 },
  { label: "Subjects", to: "/admin/subjects", icon: BookMarked },
  { label: "Institution Analytics", to: "/admin/analytics", icon: BarChart3 },
];

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const { role, loading } = useAuth();
  if (loading) return <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (role && role !== "admin") return <Navigate to="/" />;
  return (
    <DashboardShell title="Admin" roleLabel="Administration" navItems={NAV}>
      <Outlet />
    </DashboardShell>
  );
}
