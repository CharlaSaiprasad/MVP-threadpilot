import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { SocialAuth } from "@/components/auth/SocialAuth";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  name: z.string().trim().min(2, "Min 2 characters").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
});

const Signup = () => {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const result = schema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
    });
    if (!result.success) {
      const fe: Record<string, string> = {};
      result.error.issues.forEach((i) => (fe[String(i.path[0])] = i.message));
      setErrors(fe);
      return;
    }
    setErrors({});
    setSubmitting(true);

    const { error } = await supabase
      .from("signups")
      .insert({ name: result.data.name, email: result.data.email });

    setSubmitting(false);

    if (error) {
      toast({
        title: "Signup failed",
        description: error.message,
        variant: "destructive",
      });
      return;
    }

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
          <p className="mt-1 text-sm text-muted-foreground">
            Redirecting you to the dashboard…
          </p>
        </div>
      ) : (
        <>
          <SocialAuth label="Sign up" />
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
            <Button type="submit" variant="brand" size="lg" className="w-full" disabled={submitting}>
              {submitting ? "Creating account…" : "Create account"}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              By signing up you agree to our Terms and Privacy Policy.
            </p>
          </form>
        </>
      )}
    </AuthLayout>
  );
};

export default Signup;
