import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { PageHeader } from "@/components/layout/PageBits";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/_authenticated/faculty/at-risk")({ component: Page });

function Page() {
  const { data = [] } = useQuery({
    queryKey: ["at-risk"],
    queryFn: async () => {
      const { data } = await api.get('/recommendations/predictions');
      return (data.predictions || []).filter((r: any) => r.risk_level === "Medium" || r.risk_level === "High");
    },
  });

  return (
    <div className="space-y-6">
      <PageHeader title="At-Risk Students" description="Students the AI flags as Medium or High risk" />
      <Card className="border-border/60">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead><TableHead>Reg. No</TableHead><TableHead>Dept</TableHead>
                <TableHead>Predicted CGPA</TableHead><TableHead>Failure Prob</TableHead><TableHead>Risk</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.length ? data.map((r: any) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.students?.profiles?.full_name ?? "—"}</TableCell>
                  <TableCell className="font-mono text-xs">{r.students?.register_number}</TableCell>
                  <TableCell>{r.students?.department}</TableCell>
                  <TableCell>{Number(r.expected_cgpa).toFixed(2)}</TableCell>
                  <TableCell>{Number(r.failure_probability).toFixed(1)}%</TableCell>
                  <TableCell><Badge variant={r.risk_level === "High" ? "destructive" : "secondary"}><AlertTriangle className="mr-1 h-3 w-3" />{r.risk_level}</Badge></TableCell>
                </TableRow>
              )) : <TableRow><TableCell colSpan={6} className="py-8 text-center text-sm text-muted-foreground">No at-risk students detected. All students on track. 🎉</TableCell></TableRow>}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
