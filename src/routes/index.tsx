import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Cog, Disc3, GitBranch, CircleDot, Sparkles } from "lucide-react";
import blueprint from "@/assets/hero-blueprint.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

const modules = [
  {
    to: "/tractor-engine",
    icon: Cog,
    title: "Tractor Engine",
    desc: "22 labeled diesel engine components with function and role.",
  },
  {
    to: "/clutch-system",
    icon: Disc3,
    title: "Clutch System",
    desc: "Exploded view and animated power-flow of the clutch assembly.",
  },
  {
    to: "/transmission-system",
    icon: GitBranch,
    title: "Transmission",
    desc: "Gearbox anatomy with animated engine-to-wheels flow.",
  },
  {
    to: "/final-drive",
    icon: CircleDot,
    title: "Final Drive",
    desc: "Torque multiplication from differential to wheel hub.",
  },
] as const;

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.18] mix-blend-screen"
          style={{
            backgroundImage: `url(${blueprint})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden
        />
        <div className="absolute inset-0 grid-bg opacity-30" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-primary-glow">
              <Sparkles className="h-3 w-3" />
              Agricultural Education · Tractor Mechanics
            </span>

            <h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
              Agricultural Engineering
              <br />
              <span className="gradient-text">Teaching Infographics</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Interactive teaching resources for secondary school Agricultural
              Education. Explore tractor mechanics through clear, modern infographics
              built for the classroom.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/tractor-engine"
                  className="group inline-flex items-center gap-2 rounded-full btn-primary px-6 py-3.5 text-sm font-semibold"
                >
                  Explore Project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-sm font-semibold hover:border-primary/40 transition-colors"
              >
                About the Project
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {[
              ["4", "Core Systems"],
              ["50+", "Labeled Parts"],
              ["100%", "Vector Graphics"],
              ["K–12", "Secondary Level"],
            ].map(([n, l]) => (
              <div key={l} className="glass rounded-2xl px-5 py-4">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">{n}</div>
                <div className="mt-1 text-xs sm:text-sm text-muted-foreground">{l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* MODULES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Explore the <span className="gradient-text">modules</span>
            </h2>
            <p className="mt-2 text-muted-foreground max-w-xl">
              Four self-contained lessons, each with a hero infographic and
              annotated parts glossary.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {modules.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.to}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <Link
                  to={m.to}
                  className="group block glass-strong rounded-3xl p-6 sm:p-8 hover:border-primary/40 transition-colors h-full"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary/10 border border-primary/20 text-primary-glow group-hover:scale-110 transition-transform duration-500">
                      <Icon className="h-6 w-6" />
                    </span>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary-glow group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="mt-6 text-xl sm:text-2xl font-semibold">{m.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {m.desc}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
