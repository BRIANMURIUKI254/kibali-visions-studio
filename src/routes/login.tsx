import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign In — Kibali Pictures" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) {
    navigate({ to: "/admin", replace: true });
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back");
      } else {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: window.location.origin + "/admin" },
        });
        if (error) throw error;
        toast.success("Account created. Check your email to confirm.");
      }
      navigate({ to: "/admin" });
    } catch (err) {
      const e = err as Error;
      toast.error(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-2 text-[11px] tracking-widest-luxe uppercase text-muted-foreground hover:text-gold mb-10">
          <ArrowLeft size={14} /> Back to site
        </Link>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="font-display text-2xl">Kibali</span>
          <span className="text-gold text-xs tracking-widest-luxe uppercase">Studio Admin</span>
        </div>
        <h1 className="font-display text-3xl mb-10">
          {mode === "signin" ? "Welcome back." : "Create your account."}
        </h1>

        <form onSubmit={onSubmit} className="space-y-6">
          <Field label="Email" value={email} onChange={setEmail} type="email" required />
          <Field label="Password" value={password} onChange={setPassword} type="password" required />
          <button
            type="submit" disabled={busy}
            className="w-full bg-gold text-gold-foreground py-4 text-xs tracking-widest-luxe uppercase hover:bg-foreground transition-colors disabled:opacity-50"
          >
            {busy ? "…" : mode === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <button
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="mt-6 text-[11px] tracking-widest-luxe uppercase text-muted-foreground hover:text-gold w-full text-center"
        >
          {mode === "signin" ? "Need an account? Sign up" : "Have an account? Sign in"}
        </button>

        <p className="mt-10 text-xs text-muted-foreground text-center leading-relaxed">
          After your first signup, ask an existing admin to grant you the <span className="text-gold">admin</span> role
          from the dashboard. The first registered user can self-promote from the database.
        </p>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", required }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-[10px] tracking-widest-luxe uppercase text-muted-foreground mb-2">{label}</span>
      <input
        type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground"
      />
    </label>
  );
}
