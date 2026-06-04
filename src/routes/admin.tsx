import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { LogOut, ArrowLeft } from "lucide-react";

const tabs: { to: string; label: string; exact?: boolean }[] = [
  { to: "/admin", label: "Dashboard", exact: true },
  { to: "/admin/projects", label: "Projects" },
  { to: "/admin/services", label: "Services" },
  { to: "/admin/pricing", label: "Pricing" },
  { to: "/admin/testimonials", label: "Testimonials" },
  { to: "/admin/inquiries", label: "Inquiries" },
  { to: "/admin/settings", label: "Settings" },
];

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Admin — Kibali Pictures" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AdminLayout,
});

function AdminLayout() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login", replace: true });
  }, [loading, user, navigate]);

  if (loading || !user) {
    return <div className="min-h-screen bg-background" />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-6">
        <div className="max-w-md text-center">
          <h1 className="font-display text-3xl mb-4">Awaiting Access</h1>
          <p className="text-muted-foreground mb-2">
            Signed in as <span className="text-foreground">{user.email}</span>.
          </p>
          <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
            Your account needs the <span className="text-gold">admin</span> or{" "}
            <span className="text-gold">editor</span> role. An existing admin can grant it, or — if
            you are the first user — promote your account via the database.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => signOut()}
              className="border border-border px-5 py-3 text-xs tracking-widest-luxe uppercase hover:border-gold hover:text-gold transition-colors"
            >
              Sign Out
            </button>
            <Link
              to="/"
              className="bg-gold text-gold-foreground px-5 py-3 text-xs tracking-widest-luxe uppercase hover:bg-foreground transition-colors"
            >
              Back to Site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border sticky top-0 bg-background/90 backdrop-blur z-40">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-baseline gap-2">
              <span className="font-display text-xl">Kibali</span>
              <span className="text-gold text-[10px] tracking-widest-luxe uppercase">Studio</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              {tabs.map((t) => {
                const active = t.exact ? path === t.to : path.startsWith(t.to);
                return (
                  <Link
                    key={t.to}
                    to={t.to}
                    className={`text-[11px] tracking-widest-luxe uppercase transition-colors ${active ? "text-gold" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {t.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-muted-foreground hover:text-gold text-xs flex items-center gap-2"
            >
              <ArrowLeft size={14} /> View site
            </Link>
            <button
              onClick={() => signOut()}
              className="text-muted-foreground hover:text-gold text-xs flex items-center gap-2"
            >
              <LogOut size={14} /> Sign out
            </button>
          </div>
        </div>
        <div className="md:hidden border-t border-border overflow-x-auto">
          <div className="flex gap-4 px-6 py-3 whitespace-nowrap">
            {tabs.map((t) => {
              const active = t.exact ? path === t.to : path.startsWith(t.to);
              return (
                <Link
                  key={t.to}
                  to={t.to}
                  className={`text-[11px] tracking-widest-luxe uppercase ${active ? "text-gold" : "text-muted-foreground"}`}
                >
                  {t.label}
                </Link>
              );
            })}
          </div>
        </div>
      </header>
      <main className="max-w-[1400px] mx-auto px-6 md:px-10 py-10">
        <Outlet />
      </main>
    </div>
  );
}
