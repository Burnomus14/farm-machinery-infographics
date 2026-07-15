import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Download, Linkedin, Github, Instagram, Twitter, Send } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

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
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/onesmus-kipruto-121630305" },
  { icon: Github, label: "GitHub", href: "https://github.com/Burnomus14" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/burnomus14" },
  { icon: Twitter, label: "X (Twitter)", href: "https://x.com/___sachngor" },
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
                      <div className="mt-0.5 text-sm text-foreground break-words">{c.value}</div>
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
                      aria-label={s.label}
                      className="grid h-11 w-11 place-items-center rounded-xl glass hover:border-primary/40 hover:text-primary-glow transition-colors"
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
