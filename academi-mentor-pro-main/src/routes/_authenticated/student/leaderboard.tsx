import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { PageHeader } from "@/components/layout/PageBits";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trophy, Medal, Award } from "lucide-react";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/_authenticated/student/leaderboard")({ component: Page });

function Page() {
  const { user } = useAuth();
  const { data = [] } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      const { data } = await api.get('/recommendations/predictions');
      return data.predictions ?? [];
    },
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Leaderboard" description="Top performers based on AI-predicted CGPA" />
      <Card className="border-border/60">
        <CardContent className="p-0">
          <Table>
            <TableHeader><TableRow><TableHead className="w-16">Rank</TableHead><TableHead>Register No.</TableHead><TableHead>Department</TableHead><TableHead>Predicted CGPA</TableHead></TableRow></TableHeader>
            <TableBody>
              {data.length ? data.map((r: any, i: number) => {
                const isMe = r.students?.profiles && user?.user_metadata?.full_name === r.students.profiles.full_name;
                return (
                  <TableRow key={r.student_id} className={isMe ? "bg-primary/10" : ""}>
                    <TableCell className="font-semibold">
                      {i === 0 ? <Trophy className="h-5 w-5 text-warning" /> :
                        i === 1 ? <Medal className="h-5 w-5 text-muted-foreground" /> :
                          i === 2 ? <Award className="h-5 w-5 text-warning" /> : `#${i + 1}`}
                    </TableCell>
                    <TableCell>{r.students?.register_number ?? "—"}</TableCell>
                    <TableCell>{r.students?.department ?? "—"}</TableCell>
                    <TableCell className="font-bold text-primary">{Number(r.expected_cgpa).toFixed(2)}</TableCell>
                  </TableRow>
                );
              }) : <TableRow><TableCell colSpan={4} className="py-8 text-center text-sm text-muted-foreground">Leaderboard will populate as students receive AI predictions</TableCell></TableRow>}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
