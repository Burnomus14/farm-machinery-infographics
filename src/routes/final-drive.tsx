import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Cog, Disc3, CircleDot, Orbit, GitCommit, Box, Circle, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PartsGrid, type Part } from "@/components/PartsGrid";
import { InfographicFrame } from "@/components/InfographicFrame";
import img from "@/assets/finaldrive-infographic.jpg";

export const Route = createFileRoute("/final-drive")({
  head: () => ({
    meta: [
      { title: "Final Drive — Agricultural Engineering Infographics" },
      { name: "description", content: "Tractor final drive assembly: differential, bull gears, planetary gears and wheel hub." },
      { property: "og:title", content: "Tractor Final Drive Assembly" },
      { property: "og:description", content: "How torque is multiplied before reaching the tractor wheels." },
    ],
  }),
  component: FinalDrivePage,
});

const parts: Part[] = [
  { name: "Differential", icon: Cog, description: "Splits torque between the two rear axles and allows speed difference in turns." },
  { name: "Bull Gear", icon: Disc3, description: "Large ring gear that provides the first stage of speed reduction." },
  { name: "Bull Pinion", icon: CircleDot, description: "Smaller drive gear that meshes with the bull gear." },
  { name: "Planetary Gears", icon: Orbit, description: "Additional gear stage that multiplies torque with compact geometry." },
  { name: "Axle Shaft", icon: GitCommit, description: "Transfers rotational power from the final drive to the wheel hub." },
  { name: "Rear Axle Housing", icon: Box, description: "Rigid housing that supports axles, bearings and the final drive gear train." },
  { name: "Wheel Hub", icon: Circle, description: "Mounts the rear wheel and transfers torque to the tire." },
];

function FinalDrivePage() {
  return (
    <>
      <PageHeader
        eyebrow="Module 04 · Traction"
        title="Final Drive"
        description="The final drive is the last stage of power transmission — reducing speed and multiplying torque before power reaches the tractor wheels."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <InfographicFrame
          src={img}
          alt="Cutaway infographic of a tractor final drive assembly"
          caption="Cutaway of a tractor final drive showing bull gears, planetary reduction and wheel hub."
        />
      </section>

      {/* Torque multiplication visual */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="glass-strong rounded-3xl p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
            <TrendingUp className="h-6 w-6 text-primary-glow" />
            Torque <span className="gradient-text">multiplication</span>
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Each reduction stage trades rotational speed for greater torque at the wheel.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["Gearbox Output", "1×", "Reference torque leaving the transmission"],
              ["After Bull Gears", "~4×", "First reduction stage increases torque significantly"],
              ["At Wheel Hub", "~12×", "Planetary reduction delivers maximum pulling force"],
            ].map(([label, factor, note], i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="rounded-2xl bg-primary/5 border border-primary/20 p-6"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {label}
                </div>
                <div className="mt-3 text-4xl font-extrabold gradient-text">{factor}</div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{note}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">
          Parts <span className="gradient-text">glossary</span>
        </h2>
        <PartsGrid parts={parts} />
      </section>
    </>
  );
}
