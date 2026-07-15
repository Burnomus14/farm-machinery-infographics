import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Download, Send } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

type IconProps = { className?: string };
const LinkedInIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21H17.6v-5.5c0-1.3-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21H9z"/>
  </svg>
);
const GithubIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.57.1.78-.25.78-.55v-1.9c-3.2.7-3.87-1.54-3.87-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.1-.76.4-1.27.74-1.56-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.3 1.19-3.1-.12-.3-.52-1.49.11-3.1 0 0 .97-.31 3.19 1.18a11 11 0 0 1 5.81 0c2.21-1.49 3.18-1.18 3.18-1.18.64 1.61.24 2.8.12 3.1.74.8 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.77 1.06.77 2.15v3.18c0 .3.21.66.79.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/>
  </svg>
);
const InstagramIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);
const XIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M18.244 2H21l-6.53 7.46L22 22h-6.86l-4.79-6.27L4.8 22H2.04l6.98-7.98L2 2h6.98l4.34 5.74L18.24 2zm-2.4 18h1.9L7.24 4H5.23l10.6 16z"/>
  </svg>
);

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Agricultural Engineering Infographics" },
      { name: "description", content: "Get in touch about the teaching practice project or download the printable PDF." },
      { property: "og:title", content: "Contact" },
      { property: "og:description", content: "Contact the project author and download materials." },
    ],
  }),
  component: Contact,
});

const socials = [
  { icon: LinkedInIcon, label: "LinkedIn", href: "https://www.linkedin.com/in/onesmus-kipruto-121630305" },
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/Burnomus14" },
  { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com/burnomus14" },
  { icon: XIcon, label: "X (Twitter)", href: "https://x.com/___sachngor" },
];

const contact = [
  { icon: Mail, label: "Email", value: "nsmskipruto@gmail.com", href: "mailto:nsmskipruto@gmail.com" },
  { icon: Phone, label: "Phone", value: "0728 074 301", href: "tel:+254728074301" },
  { icon: MapPin, label: "Location", value: "Faculty of Agricultural Engineering" },
];

function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        description="Questions about the project, requests for classroom use, or feedback — I'd love to hear from you."
      />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-6 lg:grid-cols-5">
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass-strong rounded-3xl p-6 sm:p-8"
          >
            <h2 className="text-xl font-semibold">Reach out</h2>
            <ul className="mt-6 space-y-4">
              {contact.map((c) => {
                const Icon = c.icon;
                return (
                  <li key={c.label} className="flex items-start gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 border border-primary/20 text-primary-glow">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs uppercase tracking-wider text-muted-foreground">
                        {c.label}
                      </div>
                      <div className="mt-0.5 text-sm text-foreground break-words">
                        {"href" in c && c.href ? (
                          <a href={c.href} className="hover:text-primary-glow transition-colors">{c.value}</a>
                        ) : (
                          c.value
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 pt-6 border-t border-border/40">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
                Follow the project
              </div>
              <div className="flex flex-wrap gap-2">
                {socials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid h-11 w-11 place-items-center rounded-xl glass hover:border-primary/40 hover:text-primary-glow hover:-translate-y-0.5 transition-all"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            <a
              href="#"
              className="mt-8 group inline-flex w-full items-center justify-center gap-2 rounded-2xl btn-primary px-5 py-3.5 text-sm font-semibold"
            >
              <Download className="h-4 w-4" />
              Download PDF portfolio
            </a>
          </motion.aside>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={(e) => e.preventDefault()}
            className="lg:col-span-3 glass-strong rounded-3xl p-6 sm:p-8 grid gap-4"
          >
            <h2 className="text-xl font-semibold">Send a message</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm">
                <span className="text-muted-foreground">Name</span>
                <input
                  type="text"
                  className="rounded-xl bg-muted/50 border border-border px-4 py-3 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition"
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-1.5 text-sm">
                <span className="text-muted-foreground">Email</span>
                <input
                  type="email"
                  className="rounded-xl bg-muted/50 border border-border px-4 py-3 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition"
                  placeholder="you@school.edu"
                />
              </label>
            </div>
            <label className="grid gap-1.5 text-sm">
              <span className="text-muted-foreground">Subject</span>
              <input
                type="text"
                className="rounded-xl bg-muted/50 border border-border px-4 py-3 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition"
                placeholder="Using the infographics in class"
              />
            </label>
            <label className="grid gap-1.5 text-sm">
              <span className="text-muted-foreground">Message</span>
              <textarea
                rows={5}
                className="rounded-xl bg-muted/50 border border-border px-4 py-3 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition resize-none"
                placeholder="Tell me a bit about your class or request…"
              />
            </label>
            <button
              type="submit"
              className="mt-2 group inline-flex items-center justify-center gap-2 rounded-2xl btn-primary px-5 py-3.5 text-sm font-semibold"
            >
              Send message
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.form>
        </div>
      </section>
    </>
  );
}
