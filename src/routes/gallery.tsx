import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import engine from "@/assets/engine-infographic.jpg";
import clutch from "@/assets/clutch-infographic.jpg";
import transmission from "@/assets/transmission-infographic.jpg";
import finalDrive from "@/assets/finaldrive-infographic.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Agricultural Engineering Infographics" },
      { name: "description", content: "Full-resolution gallery of teaching infographics with lightbox preview." },
      { property: "og:title", content: "Infographic Gallery" },
      { property: "og:description", content: "Zoom into every teaching infographic in the project." },
    ],
  }),
  component: Gallery,
});

const items = [
  { src: engine, title: "Tractor Diesel Engine", tag: "Power" },
  { src: clutch, title: "Clutch Assembly", tag: "Coupling" },
  { src: transmission, title: "Gearbox Transmission", tag: "Transfer" },
  { src: finalDrive, title: "Final Drive Assembly", tag: "Traction" },
];

function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Teaching Infographics"
        description="Every infographic from the project in one place. Click any image to zoom in and inspect the details."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-6 sm:grid-cols-2">
          {items.map((item, i) => (
            <motion.button
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              onClick={() => setActive(i)}
              className="group relative block glass-strong rounded-3xl p-3 text-left overflow-hidden"
            >
              <div className="relative overflow-hidden rounded-2xl bg-white">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-3 right-3 grid place-items-center h-10 w-10 rounded-full glass-strong opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="h-4 w-4" />
                </div>
              </div>
              <div className="flex items-center justify-between px-2 pt-3 pb-1">
                <h3 className="font-semibold">{item.title}</h3>
                <span className="text-xs font-medium text-primary-glow rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5">
                  {item.tag}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/90 backdrop-blur-xl grid place-items-center p-4 sm:p-8"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-6xl w-full max-h-full overflow-auto rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-3 right-3 z-10 grid h-11 w-11 place-items-center rounded-full glass-strong hover:border-primary/40 transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={items[active].src}
                alt={items[active].title}
                className="w-full h-auto rounded-2xl bg-white"
              />
              <div className="absolute bottom-3 left-3 rounded-full glass-strong px-4 py-2 text-sm font-medium">
                {items[active].title}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
