import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Target, GraduationCap, Lightbulb, BookOpen, Cpu, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the Project — Agricultural Engineering Infographics" },
      { name: "description", content: "Purpose, learning objectives, and technologies behind these agricultural engineering infographics." },
      { property: "og:title", content: "About the Project" },
      { property: "og:description", content: "Visual resources that make agricultural engineering easier to explore and understand." },
    ],
  }),
  component: About,
});

const sections = [
  {
    icon: Target,
    title: "Purpose",
    body: "To design a modern, visual and interactive teaching resource that helps secondary school students clearly understand the mechanical systems of an agricultural tractor.",
  },
  {
    icon: GraduationCap,
    title: "Importance in Agricultural Education",
    body: "Practical understanding of tractor mechanics is fundamental to agricultural training. Clear infographics bridge the gap between abstract theory and the machinery students meet in the field.",
  },
  {
    icon: Lightbulb,
    title: "Learning Objectives",
    body: "Identify and describe the function of each major component in the engine, clutch, transmission and final drive; trace the flow of power from combustion to wheel rotation.",
    bullets: [
      "Name and locate 50+ tractor components",
      "Explain how power is generated and transmitted",
      "Interpret cutaway and exploded-view diagrams",
      "Relate mechanical concepts to field operations",
    ],
  },
  {
    icon: BookOpen,
    title: "Learning Approach",
    body: "Visual-first learning with layered detail: hero infographic → labeled callouts → parts glossary → animated power-flow diagrams. Encourages both overview scanning and deep study.",
  },
  {
    icon: Cpu,
    title: "Technologies Used",
    body: "Built with React, TanStack Router, Tailwind CSS and Framer Motion for smooth, responsive interactions across desktop, tablet and mobile.",
  },
];

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="About the Project"
        description="An educational resource that makes agricultural engineering concepts easier to explore through clear, visual infographics."
      />

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-6">
          {sections.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.06 }}
                className="glass-strong rounded-3xl p-6 sm:p-8"
              >
                <div className="flex items-start gap-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 border border-primary/20 text-primary-glow">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-xl sm:text-2xl font-semibold">{s.title}</h2>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{s.body}</p>
                    {s.bullets && (
                      <ul className="mt-4 grid sm:grid-cols-2 gap-2">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary-glow shrink-0" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </>
  );
}
