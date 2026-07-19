import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { PageHeader, StatCard } from "@/components/layout/PageBits";
import { Building2 } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/departments")({ component: Page });

function Page() {
  const { data: students = [] } = useQuery({ queryKey: ["d-students"], queryFn: async () => (await api.get("/students")).data?.students ?? [] });
  const dist = students.reduce((a: Record<string, number>, s: any) => ({ ...a, [s.department]: (a[s.department] || 0) + 1 }), {});
  return (
    <div className="space-y-6">
      <PageHeader title="Departments" description="Institutional departments overview" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(dist).map(([d, count]) => (
          <StatCard key={d} label={d} value={count as number} hint="students" icon={<Building2 className="h-5 w-5" />} tone="primary" />
        ))}
        {Object.keys(dist).length === 0 && <p className="text-sm text-muted-foreground">No departments yet</p>}
      </div>
    </div>
  );
}
