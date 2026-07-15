import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Disc3, Layers, Circle, Cog, Footprints, ArrowRight, Play, Pause,
  Spline, Anchor, Radius,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PartsGrid, type Part } from "@/components/PartsGrid";
import { InfographicFrame } from "@/components/InfographicFrame";
import clutchImg from "@/assets/clutch-infographic.jpg";

export const Route = createFileRoute("/clutch-system")({
  head: () => ({
    meta: [
      { title: "Clutch System — Agricultural Engineering Infographics" },
      { name: "description", content: "Exploded view of a tractor clutch with animated power flow when engaged and disengaged." },
      { property: "og:title", content: "Tractor Clutch System" },
      { property: "og:description", content: "Explore the parts and operation of the tractor clutch assembly." },
    ],
  }),
  component: ClutchPage,
});

const parts: Part[] = [
  { name: "Flywheel", icon: Disc3, description: "Bolted to the crankshaft; provides the friction surface for the clutch disc." },
  { name: "Clutch Disc", icon: Layers, description: "Friction plate that transmits torque from flywheel to input shaft." },
  { name: "Pressure Plate", icon: Circle, description: "Clamps the disc against the flywheel using spring force." },
  { name: "Release Bearing", icon: Radius, description: "Pushes the pressure plate fingers when the pedal is depressed." },
  { name: "Clutch Fork", icon: Spline, description: "Lever that transfers pedal motion to the release bearing." },
  { name: "Clutch Pedal", icon: Footprints, description: "Driver-operated lever that begins the disengagement action." },
  { name: "Pilot Bearing", icon: Anchor, description: "Supports the end of the input shaft inside the flywheel." },
  { name: "Input Shaft", icon: Cog, description: "Carries power from the clutch disc into the gearbox." },
  { name: "Pressure Springs", icon: Circle, description: "Provide the clamping force that keeps the clutch engaged." },
];

const flow = ["Engine", "Flywheel", "Clutch Disc", "Input Shaft", "Gearbox"] as const;

function ClutchPage() {
  const [playing, setPlaying] = useState(true);

  return (
    <>
      <PageHeader
        eyebrow="Module 02 · Coupling"
        title="Clutch System"
        description="The clutch smoothly connects and disconnects engine power from the transmission, enabling gear changes and controlled starts."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <InfographicFrame
          src={clutchImg}
          alt="Exploded view of a tractor clutch assembly with labeled components"
          caption="Exploded view of a single-plate dry clutch assembly."
        />
      </section>

      {/* Animated power flow */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="glass-strong rounded-3xl p-6 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">
                Power flow — <span className="gradient-text">engaged</span>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                When the pedal is released, springs clamp the disc and torque flows through.
              </p>
            </div>
            <button
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium hover:border-primary/40 transition-colors"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Pause" : "Play"}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-2 relative">
            {flow.map((step, i) => (
              <div key={step} className="flex items-center gap-2 sm:gap-3">
                <motion.div
                  animate={
                    playing
                      ? { scale: [1, 1.08, 1], boxShadow: [
                          "0 0 0px oklch(0.72 0.19 148 / 0)",
                          "0 0 30px oklch(0.72 0.19 148 / 0.6)",
                          "0 0 0px oklch(0.72 0.19 148 / 0)",
                        ] }
                      : {}
                  }
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: i * 0.4,
                    ease: "easeInOut",
                  }}
                  className="grid place-items-center rounded-2xl bg-primary/10 border border-primary/30 px-4 py-3 sm:px-5 sm:py-4 text-sm font-semibold text-primary-glow min-w-[110px] text-center"
                >
                  {step}
                </motion.div>
                {i < flow.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-primary-glow shrink-0" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-border/40 grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-primary/5 border border-primary/20 p-5">
              <div className="text-xs font-semibold text-primary-glow uppercase tracking-wider">Engaged</div>
              <p className="mt-2 text-sm text-muted-foreground">
                Pedal released → springs press pressure plate → disc grips flywheel → torque transmits to gearbox.
              </p>
            </div>
            <div className="rounded-2xl bg-muted/40 border border-border p-5">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Disengaged</div>
              <p className="mt-2 text-sm text-muted-foreground">
                Pedal pressed → fork pushes release bearing → pressure plate lifts off → disc spins free, torque interrupted.
              </p>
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
