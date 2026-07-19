import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { PageHeader } from "@/components/layout/PageBits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMyStudent, useMyProfile } from "@/lib/academic/hooks";
import api from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/_authenticated/student/profile")({ component: ProfilePage });

const DEPTS = ["CSE", "IT", "ECE", "EEE", "MECH", "CIVIL", "AIDS"];

function ProfilePage() {
  const { user } = useAuth();
  const { data: profile } = useMyProfile();
  const { data: student } = useMyStudent();
  const qc = useQueryClient();
  const [f, setF] = useState({
    full_name: "", register_number: "", department: "CSE", year: 1, semester: 1,
    previous_gpa: 0, backlogs: 0, study_hours: 0, participation: 50,
  });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (profile || student) {
      setF({
        full_name: profile?.full_name ?? "",
        register_number: student?.register_number ?? "",
        department: student?.department ?? "CSE",
        year: student?.year ?? 1,
        semester: student?.semester ?? 1,
        previous_gpa: Number(student?.previous_gpa ?? 0),
        backlogs: student?.backlogs ?? 0,
        study_hours: Number(student?.study_hours ?? 0),
        participation: student?.participation ?? 50,
      });
    }
  }, [profile, student]);

  const save = async () => {
    setBusy(true);
    try {
      await api.put('/users/profile', { full_name: f.full_name });
      if (student) {
        await api.put(`/students/${student.id}`, {
          register_number: f.register_number, department: f.department,
          year: f.year, semester: f.semester, previous_gpa: f.previous_gpa,
          backlogs: f.backlogs, study_hours: f.study_hours, participation: f.participation,
        });
      }
      qc.invalidateQueries();
      toast.success("Profile updated");
    } catch (e: any) { toast.error(e.message); }
    finally { setBusy(false); }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="My Profile" description="Update your personal & academic information" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border/60">
          <CardHeader><CardTitle>Personal Details</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Row label="Full Name"><Input value={f.full_name} onChange={(e) => setF({ ...f, full_name: e.target.value })} /></Row>
            <Row label="Email"><Input value={user?.email ?? ""} disabled /></Row>
            <Row label="Register Number"><Input value={f.register_number} onChange={(e) => setF({ ...f, register_number: e.target.value })} /></Row>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardHeader><CardTitle>Academic Details</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Row label="Department">
              <Select value={f.department} onValueChange={(v) => setF({ ...f, department: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{DEPTS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
              </Select>
            </Row>
            <div className="grid grid-cols-2 gap-4">
              <Row label="Year"><Input type="number" value={f.year} onChange={(e) => setF({ ...f, year: +e.target.value })} /></Row>
              <Row label="Semester"><Input type="number" value={f.semester} onChange={(e) => setF({ ...f, semester: +e.target.value })} /></Row>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Row label="Previous GPA"><Input type="number" step="0.01" value={f.previous_gpa} onChange={(e) => setF({ ...f, previous_gpa: +e.target.value })} /></Row>
              <Row label="Backlogs"><Input type="number" value={f.backlogs} onChange={(e) => setF({ ...f, backlogs: +e.target.value })} /></Row>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Row label="Study Hours / day"><Input type="number" step="0.5" value={f.study_hours} onChange={(e) => setF({ ...f, study_hours: +e.target.value })} /></Row>
              <Row label="Class Participation (%)"><Input type="number" value={f.participation} onChange={(e) => setF({ ...f, participation: +e.target.value })} /></Row>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="flex justify-end">
        <Button onClick={save} disabled={busy}>{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save changes"}</Button>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label className="text-xs text-muted-foreground">{label}</Label>{children}</div>;
}
