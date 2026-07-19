import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/layout/PageBits";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/faculty")({ component: Page });

function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Faculty" description="Institution faculty accounts" />
      <Card className="border-border/60"><CardContent className="p-8">
        <div className="flex items-center gap-4">
          <div className="gradient-primary flex h-12 w-12 items-center justify-center rounded-xl text-primary-foreground"><GraduationCap className="h-6 w-6" /></div>
          <div>
            <h3 className="font-semibold">Faculty User</h3>
            <p className="text-sm text-muted-foreground">faculty@gmail.com • Fixed institutional account</p>
          </div>
        </div>
      </CardContent></Card>
    </div>
  );
}
