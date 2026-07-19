import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { PageHeader } from "@/components/layout/PageBits";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Pencil, Trash2, Search } from "lucide-react";
import { useState, useMemo } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/faculty/students")({ component: Page });

function Page() {
  const qc = useQueryClient();
  const [q, setQ] = useState("");
  const { data: students = [] } = useQuery({
    queryKey: ["faculty-students"],
    queryFn: async () => {
      const { data } = await api.get("/students");
      return data?.students ?? [];
    },
  });

  const filtered = useMemo(() => students.filter((s: any) =>
    !q || s.register_number.toLowerCase().includes(q.toLowerCase()) ||
    s.department.toLowerCase().includes(q.toLowerCase()) ||
    s.profiles?.full_name?.toLowerCase().includes(q.toLowerCase())
  ), [students, q]);

  const del = async (id: string) => {
    if (!confirm("Delete this student record?")) return;
    try {
      await api.delete(`/students/${id}`);
      toast.success("Deleted"); qc.invalidateQueries();
    } catch (e: any) { toast.error(e.response?.data?.message || e.message); }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Students" description="View and manage all students"
        action={<div className="flex items-center gap-2">
          <div className="relative"><Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="pl-8" /></div>
        </div>}
      />
      <Card className="border-border/60">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reg. No</TableHead><TableHead>Name</TableHead><TableHead>Email</TableHead>
                <TableHead>Dept</TableHead><TableHead>Year/Sem</TableHead><TableHead>GPA</TableHead>
                <TableHead>Backlogs</TableHead><TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length ? filtered.map((s: any) => (
                <TableRow key={s.id}>
                  <TableCell className="font-mono text-xs">{s.register_number}</TableCell>
                  <TableCell className="font-medium">{s.profiles?.full_name ?? "—"}</TableCell>
                  <TableCell className="text-muted-foreground">{s.profiles?.email ?? "—"}</TableCell>
                  <TableCell>{s.department}</TableCell>
                  <TableCell>{s.year} / {s.semester}</TableCell>
                  <TableCell>{Number(s.previous_gpa).toFixed(2)}</TableCell>
                  <TableCell>{s.backlogs}</TableCell>
                  <TableCell><div className="flex gap-1">
                    <EditDialog student={s} />
                    <Button size="icon" variant="ghost" onClick={() => del(s.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </div></TableCell>
                </TableRow>
              )) : <TableRow><TableCell colSpan={8} className="py-8 text-center text-sm text-muted-foreground">No students</TableCell></TableRow>}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function EditDialog({ student }: { student: any }) {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ year: student.year, semester: student.semester, previous_gpa: student.previous_gpa, backlogs: student.backlogs });
  const save = async () => {
    try {
      await api.put(`/students/${student.id}`, f);
      toast.success("Updated"); qc.invalidateQueries(); setOpen(false);
    } catch (e: any) { toast.error(e.response?.data?.message || e.message); }
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button size="icon" variant="ghost"><Pencil className="h-4 w-4" /></Button></DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Edit Student</DialogTitle></DialogHeader>
        <div className="grid gap-3 py-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><Label className="text-xs">Year</Label><Input type="number" value={f.year} onChange={(e) => setF({ ...f, year: +e.target.value })} /></div>
            <div className="space-y-1.5"><Label className="text-xs">Semester</Label><Input type="number" value={f.semester} onChange={(e) => setF({ ...f, semester: +e.target.value })} /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><Label className="text-xs">Previous GPA</Label><Input type="number" step="0.01" value={f.previous_gpa} onChange={(e) => setF({ ...f, previous_gpa: +e.target.value })} /></div>
            <div className="space-y-1.5"><Label className="text-xs">Backlogs</Label><Input type="number" value={f.backlogs} onChange={(e) => setF({ ...f, backlogs: +e.target.value })} /></div>
          </div>
        </div>
        <DialogFooter><Button onClick={save}>Save</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
