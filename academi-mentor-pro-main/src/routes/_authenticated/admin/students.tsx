import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { PageHeader } from "@/components/layout/PageBits";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const Route = createFileRoute("/_authenticated/admin/students")({ component: Page });

function Page() {
  const { data = [] } = useQuery({
    queryKey: ["admin-students"],
    queryFn: async () => (await api.get("/students")).data?.students ?? [],
  });
  return (
    <div className="space-y-6">
      <PageHeader title="All Students" description="Institution-wide student directory" />
      <Card className="border-border/60"><CardContent className="p-0">
        <Table>
          <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Reg. No</TableHead><TableHead>Email</TableHead><TableHead>Dept</TableHead><TableHead>Year</TableHead><TableHead>Sem</TableHead></TableRow></TableHeader>
          <TableBody>
            {data.length ? data.map((s: any) => (
              <TableRow key={s.id}>
                <TableCell className="font-medium">{s.profiles?.full_name}</TableCell>
                <TableCell className="font-mono text-xs">{s.register_number}</TableCell>
                <TableCell className="text-muted-foreground">{s.profiles?.email}</TableCell>
                <TableCell>{s.department}</TableCell><TableCell>{s.year}</TableCell><TableCell>{s.semester}</TableCell>
              </TableRow>
            )) : <TableRow><TableCell colSpan={6} className="py-8 text-center text-sm text-muted-foreground">No students</TableCell></TableRow>}
          </TableBody>
        </Table>
      </CardContent></Card>
    </div>
  );
}
