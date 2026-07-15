import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export type Part = {
  name: string;
  description: string;
  icon: LucideIcon;
};

export function PartsGrid({ parts }: { parts: Part[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {parts.map((part, i) => {
        const Icon = part.icon;
        return (
          <motion.article
            key={part.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
            whileHover={{ y: -4 }}
            className="group glass rounded-2xl p-5 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 border border-primary/20 text-primary-glow group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-semibold text-foreground">{part.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                  {part.description}
                </p>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
