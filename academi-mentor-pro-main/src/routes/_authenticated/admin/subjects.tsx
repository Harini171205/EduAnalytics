import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { PageHeader } from "@/components/layout/PageBits";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const Route = createFileRoute("/_authenticated/admin/subjects")({ component: Page });

function Page() {
  const { data = [] } = useQuery({ queryKey: ["adm-subjects"], queryFn: async () => (await api.get('/courses/subjects')).data?.subjects ?? [] });
  return (
    <div className="space-y-6">
      <PageHeader title="Subjects" description="Institution-wide curriculum" />
      <Card className="border-border/60"><CardContent className="p-0">
        <Table>
          <TableHeader><TableRow><TableHead>Code</TableHead><TableHead>Name</TableHead><TableHead>Dept</TableHead><TableHead>Sem</TableHead><TableHead>Credits</TableHead></TableRow></TableHeader>
          <TableBody>
            {data.map((s: any) => (
              <TableRow key={s.id}>
                <TableCell className="font-mono text-xs">{s.code}</TableCell>
                <TableCell className="font-medium">{s.name}</TableCell>
                <TableCell>{s.department}</TableCell><TableCell>{s.semester}</TableCell><TableCell>{s.credits}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent></Card>
    </div>
  );
}
