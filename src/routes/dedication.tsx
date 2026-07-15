import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Sprout } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/dedication")({
  head: () => ({
    meta: [
      { title: "Dedication — Agricultural Engineering Infographics" },
      {
        name: "description",
        content:
          "A heartfelt dedication to family and loved ones whose support made this teaching practice project possible.",
      },
      { property: "og:title", content: "Dedication" },
      {
        property: "og:description",
        content: "Dedicated with gratitude to family and mentors.",
      },
    ],
  }),
  component: Dedication,
});

function Dedication() {
  return (
    <>
      <PageHeader
        eyebrow="With gratitude"
        title="Dedication"
        description="A note of thanks to those who have walked this academic journey alongside me."
      />

      <section className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="pointer-events-none absolute inset-x-0 top-10 grid place-items-center" aria-hidden>
          <div className="h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        </div>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative glass-strong rounded-3xl p-8 sm:p-14"
        >
          <div className="flex items-center gap-3 text-primary-glow">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 border border-primary/20">
              <Heart className="h-5 w-5" />
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Dedicated to my family
            </span>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-8 text-lg sm:text-xl leading-relaxed text-foreground/90"
          >
            I dedicate this project to my beloved{" "}
            <span className="gradient-text font-semibold">parents and family</span>{" "}
            for their unwavering love, prayers, sacrifices, encouragement, and
            constant support throughout my academic journey. Their belief in me
            has been my greatest source of strength and motivation.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-6 text-lg sm:text-xl leading-relaxed text-foreground/90"
          >
            This achievement is a reflection of their dedication, and I am
            deeply grateful for everything they have done to help me reach this
            milestone.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-12 pt-8 border-t border-border/40 flex flex-col items-end"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              With gratitude,
            </span>
            <span
              className="mt-3 text-4xl sm:text-5xl gradient-text"
              style={{
                fontFamily:
                  '"Great Vibes", "Segoe Script", "Brush Script MT", cursive',
                letterSpacing: "0.02em",
              }}
            >
              Onesmus Kipruto
            </span>
            <span className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Sprout className="h-3.5 w-3.5 text-primary" />
              Teaching Practice · Agricultural Engineering
            </span>
          </motion.div>
        </motion.article>
      </section>
    </>
  );
}
