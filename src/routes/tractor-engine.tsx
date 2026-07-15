import { createFileRoute } from "@tanstack/react-router";
import {
  Box, Layers, CircleDot, GitCommit, Cog, RotateCw, Wind, Disc3,
  Droplet, Fuel, Filter, Waves, Fan, Thermometer, Zap, Battery,
  ArrowUpFromLine, ArrowDownToLine, Container, Timer, Flame, PlugZap,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PartsGrid, type Part } from "@/components/PartsGrid";
import { InfographicFrame } from "@/components/InfographicFrame";
import engineImg from "@/assets/engine-infographic.jpg";

export const Route = createFileRoute("/tractor-engine")({
  head: () => ({
    meta: [
      { title: "Tractor Engine — Agricultural Engineering Infographics" },
      { name: "description", content: "Labeled diesel tractor engine infographic with 22 components and their functions." },
      { property: "og:title", content: "Tractor Diesel Engine — Labeled Infographic" },
      { property: "og:description", content: "Explore 22 components of a tractor diesel engine with clear educational labels." },
    ],
  }),
  component: EnginePage,
});

const parts: Part[] = [
  { name: "Cylinder Block", icon: Box, description: "Main engine structure housing the cylinders and coolant passages." },
  { name: "Cylinder Head", icon: Layers, description: "Seals the top of the cylinders and holds valves and injectors." },
  { name: "Pistons", icon: CircleDot, description: "Move up and down to compress air and transmit combustion force." },
  { name: "Connecting Rods", icon: GitCommit, description: "Link pistons to the crankshaft, converting linear motion." },
  { name: "Crankshaft", icon: RotateCw, description: "Converts piston motion into rotary motion delivered to the flywheel." },
  { name: "Camshaft", icon: Cog, description: "Controls the timing of intake and exhaust valve operation." },
  { name: "Valves", icon: ArrowUpFromLine, description: "Open and close to admit air and expel exhaust gases." },
  { name: "Flywheel", icon: Disc3, description: "Stores rotational energy and smooths engine power delivery." },
  { name: "Fuel Injector", icon: Droplet, description: "Sprays atomized diesel into the combustion chamber." },
  { name: "Fuel Pump", icon: Fuel, description: "Supplies fuel at high pressure from tank to injectors." },
  { name: "Air Filter", icon: Wind, description: "Cleans incoming air to prevent engine wear." },
  { name: "Oil Filter", icon: Filter, description: "Removes contaminants from circulating engine oil." },
  { name: "Radiator", icon: Waves, description: "Dissipates heat from engine coolant to the atmosphere." },
  { name: "Cooling Fan", icon: Fan, description: "Draws air through the radiator to improve cooling." },
  { name: "Water Pump", icon: Droplet, description: "Circulates coolant between the engine and radiator." },
  { name: "Alternator", icon: Zap, description: "Generates electricity and recharges the battery while running." },
  { name: "Starter Motor", icon: PlugZap, description: "Cranks the engine during startup using battery power." },
  { name: "Battery", icon: Battery, description: "Stores electrical energy for starting and accessories." },
  { name: "Exhaust Manifold", icon: ArrowUpFromLine, description: "Collects exhaust gases from cylinders and routes them out." },
  { name: "Intake Manifold", icon: ArrowDownToLine, description: "Distributes filtered air to each cylinder." },
  { name: "Sump (Oil Pan)", icon: Container, description: "Reservoir at the base of the engine that stores engine oil." },
  { name: "Timing Gears", icon: Timer, description: "Synchronize the crankshaft with the camshaft for correct valve timing." },
];

function EnginePage() {
  return (
    <>
      <PageHeader
        eyebrow="Module 01 · Power"
        title="Tractor Diesel Engine"
        description="A labeled study of the diesel engine — the powerplant that converts fuel into rotary motion for every tractor operation."
      >
        <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <Flame className="h-4 w-4 text-primary-glow" />
          22 core components · 4-stroke cycle
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <InfographicFrame
          src={engineImg}
          alt="Exploded infographic of a tractor diesel engine with labeled components"
          caption="Exploded cutaway of a 4-cylinder, 4-stroke direct-injection tractor diesel engine."
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">
          Parts <span className="gradient-text">glossary</span>
        </h2>
        <PartsGrid parts={parts} />
      </section>
    </>
  );
}
