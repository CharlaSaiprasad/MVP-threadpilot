import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { createRecord } from "@/services/db";

const schema = z.object({
  name: z.string().trim().min(2, "Min 2 characters").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z.string().min(6, "Min 6 characters").max(100),
});

const Signup = () => {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      password: data.get("password"),
    });
    if (!parsed.success) {
      const fe: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (fe[String(i.path[0])] = i.message));
      setErrors(fe);
      return;
    }
    setErrors({});
    setSubmitting(true);

    // 1) Create the auth user. emailRedirectTo is required for the email-confirm flow
    //    even though we've enabled auto-confirm — keeps things working if it's ever toggled off.
    const { error: signUpError } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
        data: { display_name: parsed.data.name },
      },
    });

    if (signUpError) {
      setSubmitting(false);
      toast({ title: "Signup failed", description: signUpError.message, variant: "destructive" });
      return;
    }

    // 2) Mirror the legacy `signups` table (no auth required) so the dashboard's
    //    public list still works.
    try {
      await createRecord("signups", { name: parsed.data.name, email: parsed.data.email });
    } catch {
      // non-fatal — auth user already exists
    }

    setSubmitting(false);
    setSuccess(true);
    toast({ title: "Pilot account created.", description: "Welcome aboard." });
    setTimeout(() => navigate("/dashboard"), 1200);
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start saving 6 hours a week from your inbox."
      footerText={
        <>
          Already flying?{" "}
          <Link to="/login" className="font-medium text-brand hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      {success ? (
        <div className="rounded-xl border border-brand/30 bg-brand/10 p-6 text-center">
          <div className="text-lg font-semibold">🎉 You're signed up!</div>
          <p className="mt-1 text-sm text-muted-foreground">Redirecting you to the dashboard…</p>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={onSubmit} noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" placeholder="Amelia Hart" autoComplete="name" />
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email">Work email</Label>
            <Input id="email" name="email" type="email" placeholder="amelia@company.com" autoComplete="email" />
            {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" autoComplete="new-password" />
            {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
          </div>
          <Button type="submit" variant="brand" size="lg" className="w-full" disabled={submitting}>
            {submitting ? "Creating account…" : "Create account"}
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            By signing up you agree to our Terms and Privacy Policy.
          </p>
        </form>
      )}
    </AuthLayout>
  );
};

export default Signup;
