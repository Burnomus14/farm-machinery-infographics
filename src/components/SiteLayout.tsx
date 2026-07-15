import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Sprout, Coffee } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/tractor-engine", label: "Engine" },
  { to: "/clutch-system", label: "Clutch" },
  { to: "/transmission-system", label: "Transmission" },
  { to: "/final-drive", label: "Final Drive" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/dedication", label: "Dedication" },
  { to: "/support", label: "Support" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border/40 backdrop-blur-xl bg-background/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link to="/" className="flex min-w-0 items-center gap-2.5 shrink-0">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl btn-primary">
                <Sprout className="h-4 w-4" />
              </span>
              <span className="hidden sm:block text-sm font-semibold tracking-tight">
                AgriEng<span className="gradient-text">Infographics</span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const active =
                  item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`relative px-3 py-2 text-sm rounded-lg transition-colors ${
                      active
                        ? "text-primary-glow"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-lg bg-primary/10 border border-primary/20"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden grid h-10 w-10 shrink-0 place-items-center rounded-lg glass"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-border/40"
            >
              <div className="px-4 py-3 grid gap-1">
                {navItems.map((item) => {
                  const active =
                    item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={`px-3 py-2.5 text-sm rounded-lg transition-colors ${
                        active
                          ? "bg-primary/10 text-primary-glow border border-primary/20"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        <Outlet />
      </main>

      <Link
        to="/support"
        aria-label="Buy me a coffee"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full btn-primary px-4 py-3 text-sm font-semibold shadow-lg"
      >
        <Coffee className="h-4 w-4" />
        <span className="hidden sm:inline">Buy me a coffee</span>
      </Link>


      <footer className="mt-24 border-t border-border/40 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Agricultural Engineering Teaching Infographics.</p>
          <p>Teaching Practice Project · University Portfolio</p>
        </div>
      </footer>
    </div>
  );
}
