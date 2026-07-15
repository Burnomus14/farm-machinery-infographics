import { motion } from "framer-motion";

export function InfographicFrame({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-strong rounded-3xl p-3 sm:p-4"
    >
      <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-white">
        <img src={src} alt={alt} loading="lazy" className="w-full h-auto block" />
      </div>
      {caption && (
        <figcaption className="mt-3 px-2 text-xs text-muted-foreground text-center">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
