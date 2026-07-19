import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import api from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GraduationCap, Loader2, Sparkles, BarChart3, Brain } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

export const Route = createFileRoute("/auth")({
  validateSearch: (s: Record<string, unknown>) => ({ tab: (s.tab as string) ?? "login" }),
  component: AuthPage,
});

const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Name too short").max(80),
  registerNumber: z.string().trim().min(3, "Required").max(30),
  department: z.string().min(1, "Required"),
  year: z.coerce.number().int().min(1).max(5),
  semester: z.coerce.number().int().min(1).max(10),
  email: z.string().email(),
  password: z.string().min(6, "Min 6 chars").max(72),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, { message: "Passwords do not match", path: ["confirm"] });

function AuthPage() {
  const nav = useNavigate();
  const { session, role, loading } = useAuth();
  const { tab } = useSearch({ from: "/auth" });

  useEffect(() => {
    if (!loading && session) {
      if (role === "admin") nav({ to: "/admin" });
      else if (role === "faculty") nav({ to: "/faculty" });
      else if (role === "student") nav({ to: "/student" });
    }
  }, [session, role, loading, nav]);

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Hero */}
      <div className="gradient-primary relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between lg:p-12 lg:text-primary-foreground">
        <div className="absolute inset-0 gradient-hero opacity-40" />
        <div className="relative z-10 flex items-center gap-3">
          <div className="rounded-xl bg-primary-foreground/15 p-2 backdrop-blur">
            <GraduationCap className="h-7 w-7" />
          </div>
          <span className="text-xl font-semibold tracking-tight">EduAnalytics</span>
        </div>
        <div className="relative z-10 space-y-6">
          <h1 className="text-4xl font-bold leading-tight tracking-tight">
            AI-powered academic <br />performance intelligence
          </h1>
          <p className="max-w-md text-primary-foreground/80">
            Predict student outcomes, spot at-risk learners early, and deliver personalized learning paths — all in one modern institution portal.
          </p>
          <div className="grid gap-4 pt-4">
            <FeatureRow icon={<Brain className="h-5 w-5" />} title="AI Grade Prediction" desc="Gradient boosting model with 91% accuracy" />
            <FeatureRow icon={<Sparkles className="h-5 w-5" />} title="Personalized Recommendations" desc="Curated resources from NPTEL, GfG, LeetCode" />
            <FeatureRow icon={<BarChart3 className="h-5 w-5" />} title="Rich Analytics" desc="Attendance, marks, and progress dashboards" />
          </div>
        </div>
        <div className="relative z-10 text-xs text-primary-foreground/60">© {new Date().getFullYear()} EduAnalytics</div>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center bg-background px-4 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-6 flex items-center gap-3 lg:hidden">
            <div className="gradient-primary rounded-xl p-2 text-primary-foreground"><GraduationCap className="h-6 w-6" /></div>
            <span className="text-lg font-semibold">EduAnalytics</span>
          </div>

          <Tabs defaultValue={tab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Sign in</TabsTrigger>
              <TabsTrigger value="register">Student Register</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="mt-6">
              <LoginForm />
            </TabsContent>

            <TabsContent value="register" className="mt-6">
              <RegisterForm />
            </TabsContent>
          </Tabs>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Faculty accounts are managed by the administrator. If you experience login issues, please contact the system administrator or your department.
          </p>
        </div>
      </div>
    </div>
  );
}

function FeatureRow({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-primary-foreground/10 p-3 backdrop-blur">
      <div className="rounded-lg bg-primary-foreground/15 p-2">{icon}</div>
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-primary-foreground/70">{desc}</div>
      </div>
    </div>
  );
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const { refresh } = useAuth();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      if (data && data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        await refresh();
        toast.success("Signed in successfully");
      } else {
        toast.error("Invalid credentials");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || err.message || "Sign-in failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="border-border/60 shadow-elegant">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Welcome back</CardTitle>
        <CardDescription>Sign in to your dashboard</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign in"}
          </Button>
          <div className="rounded-lg bg-muted p-3 text-xs text-muted-foreground">
            <div className="font-medium text-foreground">Demo credentials</div>
            <div className="mt-1 grid gap-0.5">
              <span>Faculty: <code>faculty@gmail.com</code> / <code>12345</code></span>
              <span>Admin: <code>admin@gmail.com</code> / <code>12345</code></span>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

const DEPARTMENTS = ["CSE", "IT", "ECE", "EEE", "MECH", "CIVIL", "AIDS"];

function RegisterForm() {
  const [form, setForm] = useState({
    fullName: "", registerNumber: "", department: "CSE", year: "1", semester: "1",
    email: "", password: "", confirm: "",
  });
  const [busy, setBusy] = useState(false);
  const { refresh } = useAuth();
  const set = (k: keyof typeof form) => (v: any) => setForm((f) => ({ ...f, [k]: typeof v === "string" ? v : v?.target?.value ?? v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = registerSchema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setBusy(true);
    try {
      const { data } = await api.post('/auth/register', parsed.data);
      if (data && data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        await refresh();
        toast.success("Account created! Redirecting…");
      } else {
        toast.error("Account creation failed");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || err.message || "Registration failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="border-border/60 shadow-elegant">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Create your student account</CardTitle>
        <CardDescription>Only students can register here</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Full name"><Input value={form.fullName} onChange={set("fullName")} required /></Field>
            <Field label="Register number"><Input value={form.registerNumber} onChange={set("registerNumber")} required /></Field>
            <Field label="Department">
              <Select value={form.department} onValueChange={set("department")}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{DEPARTMENTS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Year">
                <Select value={form.year} onValueChange={set("year")}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{[1, 2, 3, 4].map((n) => <SelectItem key={n} value={String(n)}>{n}</SelectItem>)}</SelectContent>
                </Select>
              </Field>
              <Field label="Semester">
                <Select value={form.semester} onValueChange={set("semester")}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <SelectItem key={n} value={String(n)}>{n}</SelectItem>)}</SelectContent>
                </Select>
              </Field>
            </div>
          </div>
          <Field label="Email"><Input type="email" value={form.email} onChange={set("email")} required /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Password"><Input type="password" value={form.password} onChange={set("password")} required /></Field>
            <Field label="Confirm"><Input type="password" value={form.confirm} onChange={set("confirm")} required /></Field>
          </div>
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create account"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}
