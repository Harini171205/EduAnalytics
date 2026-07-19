import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { PageHeader } from "@/components/layout/PageBits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export type EntryKind = "attendance" | "marks" | "coding" | "mcq";
const TABLE: Record<EntryKind, "attendance" | "marks" | "coding_scores" | "mcq_scores"> = {
  attendance: "attendance", marks: "marks", coding: "coding_scores", mcq: "mcq_scores",
};

export function FacultyEntry({ kind, title }: { kind: EntryKind; title: string }) {
  const qc = useQueryClient();
  const { data: students = [] } = useQuery({
    queryKey: ["students-for-entry"],
    queryFn: async () => (await api.get("/students")).data?.students ?? [],
  });
  const [studentId, setStudentId] = useState<string>("");
  const [subject, setSubject] = useState("");
  const [present, setPresent] = useState(0);
  const [total, setTotal] = useState(0);
  const [score, setScore] = useState(0);
  const [markType, setMarkType] = useState<"semester" | "internal" | "assignment">("internal");
  const [semester, setSemester] = useState(1);

  const submit = async () => {
    if (!studentId) return toast.error("Select a student");
    let payload: any = {};
    if (kind === "attendance") payload = { student_id: studentId, subject, present, total };
    else if (kind === "marks") payload = { student_id: studentId, subject, mark_type: markType, score, semester };
    else payload = { student_id: studentId, topic: subject, score };
    try {
      await api.post(`/results/${kind}`, payload);
      toast.success("Recorded"); qc.invalidateQueries(); setSubject(""); setPresent(0); setTotal(0); setScore(0);
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title={title} description="Add or update records" />
      <Card className="max-w-2xl border-border/60">
        <CardHeader><CardTitle>New entry</CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs">Student</Label>
            <Select value={studentId} onValueChange={setStudentId}>
              <SelectTrigger><SelectValue placeholder="Select student" /></SelectTrigger>
              <SelectContent>
                {students.map((s: any) => (
                  <SelectItem key={s.id} value={s.id}>{s.profiles?.full_name} ({s.register_number})</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">{kind === "coding" || kind === "mcq" ? "Topic" : "Subject"}</Label>
            <Input value={subject} onChange={(e) => setSubject(e.target.value)} />
          </div>
          {kind === "attendance" && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5"><Label className="text-xs">Present</Label><Input type="number" value={present} onChange={(e) => setPresent(+e.target.value)} /></div>
              <div className="space-y-1.5"><Label className="text-xs">Total</Label><Input type="number" value={total} onChange={(e) => setTotal(+e.target.value)} /></div>
            </div>
          )}
          {kind === "marks" && (
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1.5"><Label className="text-xs">Type</Label>
                <Select value={markType} onValueChange={(v: any) => setMarkType(v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="internal">Internal</SelectItem>
                    <SelectItem value="semester">Semester</SelectItem>
                    <SelectItem value="assignment">Assignment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label className="text-xs">Score</Label><Input type="number" step="0.5" value={score} onChange={(e) => setScore(+e.target.value)} /></div>
              <div className="space-y-1.5"><Label className="text-xs">Semester</Label><Input type="number" value={semester} onChange={(e) => setSemester(+e.target.value)} /></div>
            </div>
          )}
          {(kind === "coding" || kind === "mcq") && (
            <div className="space-y-1.5"><Label className="text-xs">Score (out of 100)</Label><Input type="number" step="0.5" value={score} onChange={(e) => setScore(+e.target.value)} /></div>
          )}
          <Button onClick={submit} className="w-fit">Add entry</Button>
        </CardContent>
      </Card>
    </div>
  );
}
