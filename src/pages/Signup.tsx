import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { SocialAuth } from "@/components/auth/SocialAuth";
import { toast } from "@/hooks/use-toast";

const schema = z.object({
  fullName: z.string().trim().min(2, "Min 2 characters").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  role: z.string().trim().min(2, "Tell us your role").max(80),
  password: z.string().min(8, "Min 8 characters").max(100),
});

const Signup = () => {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const result = schema.safeParse({
      fullName: data.get("fullName"),
      email: data.get("email"),
      role: data.get("role"),
      password: data.get("password"),
    });
    if (!result.success) {
      const fe: Record<string, string> = {};
      result.error.issues.forEach((i) => (fe[String(i.path[0])] = i.message));
      setErrors(fe);
      return;
    }
    setErrors({});
    // TODO: integrate Supabase / Lovable Cloud signUp with emailRedirectTo
    toast({ title: "Pilot account created.", description: "Welcome aboard." });
    navigate("/dashboard");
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
      <SocialAuth label="Sign up" />
      <form className="space-y-4" onSubmit={onSubmit} noValidate>
        <div className="space-y-1.5">
          <Label htmlFor="fullName">Full name</Label>
          <Input id="fullName" name="fullName" placeholder="Amelia Hart" autoComplete="name" />
          {errors.fullName && <p className="text-xs text-destructive">{errors.fullName}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Work email</Label>
          <Input id="email" name="email" type="email" placeholder="amelia@company.com" autoComplete="email" />
          {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="role">Professional role</Label>
          <Input id="role" name="role" placeholder="Project Manager" />
          {errors.role && <p className="text-xs text-destructive">{errors.role}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" autoComplete="new-password" />
          {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
        </div>
        <Button type="submit" variant="brand" size="lg" className="w-full">
          Create account
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          By signing up you agree to our Terms and Privacy Policy.
        </p>
      </form>
    </AuthLayout>
  );
};

export default Signup;
