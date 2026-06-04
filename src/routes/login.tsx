import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";
import { ArrowLeft, Lock } from "lucide-react";

const ADMIN_EMAIL = "kibali@gmail.com";
const ADMIN_PASSWORD = "blessed";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Studio Admin — Kibali Pictures" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && user) navigate({ to: "/admin", replace: true });
  }, [loading, user, navigate]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const cleanEmail = email.trim().toLowerCase();

    if (cleanEmail !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      toast.error("Invalid studio credentials.");
      return;
    }

    setBusy(true);
    try {
      // Plain POST route — avoids TanStack serverFn RPC putting encoded metadata in the URL.
      const bootstrapRes = await fetch("/api/admin/bootstrap", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
      });
      const bootstrapBody = (await bootstrapRes.json()) as { error?: string };
      if (!bootstrapRes.ok) {
        const msg = bootstrapBody.error ?? "Could not prepare admin account.";
        if (msg.toLowerCase().includes("invalid api key")) {
          throw new Error(
            "Server Supabase key is invalid. In .env set SUPABASE_SERVICE_ROLE_KEY to only the service_role secret (no extra text before it).",
          );
        }
        throw new Error(msg);
      }
      const { error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (error) {
        if (error.message.toLowerCase().includes("invalid api key")) {
          throw new Error(
            "Client Supabase key is invalid. Check VITE_SUPABASE_KEY matches the anon/publishable key for this project in the dashboard.",
          );
        }
        throw error;
      }
      toast.success("Welcome back.");
      navigate({ to: "/admin", replace: true });
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[11px] tracking-widest-luxe uppercase text-muted-foreground hover:text-gold mb-10"
        >
          <ArrowLeft size={14} /> Back to site
        </Link>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="font-display text-2xl">Kibali</span>
          <span className="text-gold text-xs tracking-widest-luxe uppercase">Studio Admin</span>
        </div>
        <h1 className="font-display text-3xl mb-2">Restricted access.</h1>
        <p className="text-muted-foreground text-sm mb-10 flex items-center gap-2">
          <Lock size={12} className="text-gold" /> Studio owner credentials only.
        </p>

        <form onSubmit={onSubmit} className="space-y-6">
          <Field label="Email" value={email} onChange={setEmail} type="email" required />
          <Field
            label="Password"
            value={password}
            onChange={setPassword}
            type="password"
            required
          />
          <button
            type="submit"
            disabled={busy}
            className="w-full bg-gold text-gold-foreground py-4 text-xs tracking-widest-luxe uppercase hover:bg-foreground transition-colors disabled:opacity-50"
          >
            {busy ? "Signing in…" : "Enter Studio"}
          </button>
        </form>

        <p className="mt-10 text-[11px] text-muted-foreground/70 text-center leading-relaxed">
          Public registration is closed. Contact the studio owner for access.
        </p>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-[10px] tracking-widest-luxe uppercase text-muted-foreground mb-2">
        {label}
      </span>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground"
      />
    </label>
  );
}
