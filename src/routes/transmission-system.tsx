import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Cog, GitBranch, Sliders, Layers, Circle, ArrowRight, Zap, Anchor, Waypoints,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PartsGrid, type Part } from "@/components/PartsGrid";
import { InfographicFrame } from "@/components/InfographicFrame";
import img from "@/assets/transmission-infographic.jpg";

export const Route = createFileRoute("/transmission-system")({
  head: () => ({
    meta: [
      { title: "Transmission System — Agricultural Engineering Infographics" },
      { name: "description", content: "Tractor gearbox and transmission system explained with animated power flow." },
      { property: "og:title", content: "Tractor Transmission System" },
      { property: "og:description", content: "Understand shafts, gears, differential, and PTO in the tractor transmission." },
    ],
  }),
  component: TransmissionPage,
});

const parts: Part[] = [
  { name: "Input Shaft", icon: ArrowRight, description: "Receives rotary power from the clutch." },
  { name: "Countershaft", icon: Waypoints, description: "Transfers power between the input and main shaft through gears." },
  { name: "Main Shaft", icon: GitBranch, description: "Delivers gearbox output to the differential and PTO." },
  { name: "Gear Selector", icon: Sliders, description: "Slides gears or synchronizers into engagement with the shaft." },
  { name: "Gear Lever", icon: Sliders, description: "Driver-operated lever that positions the gear selector fork." },
  { name: "Synchronizer", icon: Layers, description: "Matches gear speeds for smooth, silent shifting." },
  { name: "Bearings", icon: Circle, description: "Support rotating shafts and reduce friction inside the gearbox." },
  { name: "Differential", icon: Cog, description: "Allows left and right wheels to rotate at different speeds when turning." },
  { name: "PTO Drive", icon: Anchor, description: "Power take-off that transmits engine power to implements." },
];

const flow = ["Engine", "Clutch", "Gearbox", "Differential", "Final Drive", "Wheels"] as const;

function TransmissionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Module 03 · Transfer"
        title="Transmission System"
        description="The gearbox adjusts speed and torque from the engine and distributes power to the wheels and implements via the PTO."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <InfographicFrame
          src={img}
          alt="Cutaway infographic of a tractor gearbox transmission system"
          caption="Cutaway of a tractor gearbox showing shafts, gears, synchronizer and differential output."
        />
      </section>

      {/* Animated end-to-end power flow */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="glass-strong rounded-3xl p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold">
            End-to-end <span className="gradient-text">power flow</span>
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            From combustion in the cylinders to the ground contact patch.
          </p>

          <div className="mt-8 relative overflow-x-auto pb-2">
            <div className="flex items-center gap-3 min-w-max">
              {flow.map((step, i) => (
                <div key={step} className="flex items-center gap-3">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="grid place-items-center rounded-2xl bg-primary/10 border border-primary/30 px-5 py-4 text-sm font-semibold text-primary-glow min-w-[120px]"
                  >
                    <Zap className="h-4 w-4 mb-1.5" />
                    {step}
                  </motion.div>
                  {i < flow.length - 1 && (
                    <motion.div
                      animate={{ x: [0, 6, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                    >
                      <ArrowRight className="h-4 w-4 text-primary-glow" />
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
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
