import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Coffee, Loader2, Smartphone, CreditCard, Check, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { initiateMpesaStkPush } from "@/lib/mpesa.functions";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Buy Me a Coffee — Support My Work" },
      {
        name: "description",
        content:
          "Support the Agricultural Engineering teaching portfolio via M-Pesa or card. Every contribution funds new infographics and open teaching resources.",
      },
      { property: "og:title", content: "Support My Work" },
      {
        property: "og:description",
        content: "Buy me a coffee via M-Pesa or card and help fund open teaching materials.",
      },
    ],
  }),
  component: Support,
});

const PRESETS = [100, 200, 500, 1000, 2000];

function Support() {
  const stkPush = useServerFn(initiateMpesaStkPush);

  const [amount, setAmount] = useState<number>(200);
  const [custom, setCustom] = useState<string>("");
  const [method, setMethod] = useState<"mpesa" | "card">("mpesa");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    { kind: "idle" } | { kind: "loading" } | { kind: "success"; msg: string } | { kind: "error"; msg: string }
  >({ kind: "idle" });

  const effectiveAmount = custom.trim() ? Number(custom) : amount;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!Number.isFinite(effectiveAmount) || effectiveAmount < 10) {
      setStatus({ kind: "error", msg: "Enter an amount of at least KSh 10." });
      return;
    }

    if (method === "card") {
      setStatus({
        kind: "error",
        msg: "Card checkout is not yet configured on this deployment. Please use M-Pesa or contact the site owner to enable the card gateway.",
      });
      return;
    }

    setStatus({ kind: "loading" });
    try {
      const res = await stkPush({
        data: {
          phone,
          amount: Math.round(effectiveAmount),
          name,
          message,
        },
      });
      if (res.ok) {
        setStatus({ kind: "success", msg: res.message });
      } else {
        setStatus({ kind: "error", msg: res.error });
      }
    } catch (err) {
      setStatus({
        kind: "error",
        msg: err instanceof Error ? err.message : "Something went wrong.",
      });
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Buy me a coffee"
        title="☕ Support my work"
        description="If this portfolio helps your teaching or learning, consider funding the next batch of infographics. Every shilling goes directly into new resources."
      />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 grid gap-6 lg:grid-cols-5">
        {/* Left: message + animated coffee */}
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 glass-strong rounded-3xl p-8"
        >
          <div className="relative mx-auto h-40 w-40">
            <motion.div
              aria-hidden
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 grid place-items-center"
            >
              <span className="grid h-28 w-28 place-items-center rounded-full bg-primary/15 border border-primary/30 shadow-[0_0_60px_theme(colors.primary/40)]">
                <Coffee className="h-12 w-12 text-primary-glow" />
              </span>
            </motion.div>
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                aria-hidden
                className="absolute left-1/2 top-4 h-2 w-2 rounded-full bg-primary/60"
                initial={{ opacity: 0, y: 0, x: 0 }}
                animate={{ opacity: [0, 1, 0], y: [-6, -34, -50], x: [0, i === 1 ? -8 : 8, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.5 }}
              />
            ))}
          </div>

          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            If you enjoy this educational portfolio and would like to support my
            work in developing high-quality Agricultural Education resources,
            you can buy me a coffee. Every contribution helps me create more
            interactive learning materials, teaching infographics, and
            educational content for students and teachers.
            <span className="block mt-3 text-foreground/80 inline-flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-primary" /> Thank you for your support!
            </span>
          </p>
        </motion.aside>

        {/* Right: form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={onSubmit}
          className="lg:col-span-3 glass-strong rounded-3xl p-6 sm:p-8 grid gap-5"
        >
          <div>
            <h2 className="text-lg font-semibold">Choose an amount</h2>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {PRESETS.map((p) => {
                const active = !custom && amount === p;
                return (
                  <button
                    type="button"
                    key={p}
                    onClick={() => {
                      setAmount(p);
                      setCustom("");
                    }}
                    className={`rounded-xl px-3 py-3 text-sm font-medium border transition ${
                      active
                        ? "bg-primary/15 border-primary/40 text-primary-glow"
                        : "glass hover:border-primary/30"
                    }`}
                  >
                    KSh {p.toLocaleString()}
                  </button>
                );
              })}
              <input
                type="number"
                min={10}
                inputMode="numeric"
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                placeholder="Custom"
                className="col-span-3 sm:col-span-6 rounded-xl bg-muted/50 border border-border px-4 py-3 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Payment method</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {[
                { id: "mpesa", label: "M-Pesa (STK Push)", Icon: Smartphone },
                { id: "card", label: "Card (Visa / Mastercard)", Icon: CreditCard },
              ].map((opt) => {
                const active = method === opt.id;
                const Icon = opt.Icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMethod(opt.id as "mpesa" | "card")}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm border transition ${
                      active
                        ? "bg-primary/15 border-primary/40 text-primary-glow"
                        : "glass hover:border-primary/30"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {method === "mpesa" && (
            <label className="grid gap-1.5 text-sm">
              <span className="text-muted-foreground">Safaricom phone number</span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="07XX XXX XXX"
                className="rounded-xl bg-muted/50 border border-border px-4 py-3 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
              />
            </label>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm">
              <span className="text-muted-foreground">Your name (optional)</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={80}
                placeholder="Anonymous friend"
                className="rounded-xl bg-muted/50 border border-border px-4 py-3 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
              />
            </label>
            <label className="grid gap-1.5 text-sm">
              <span className="text-muted-foreground">Short message (optional)</span>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={200}
                placeholder="Keep it up!"
                className="rounded-xl bg-muted/50 border border-border px-4 py-3 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={status.kind === "loading"}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl btn-primary px-5 py-3.5 text-sm font-semibold disabled:opacity-60"
          >
            {status.kind === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending request…
              </>
            ) : (
              <>
                <Coffee className="h-4 w-4" />
                Donate KSh {Number.isFinite(effectiveAmount) ? Math.round(effectiveAmount).toLocaleString() : "—"}
              </>
            )}
          </button>

          {status.kind === "success" && (
            <div className="rounded-2xl border border-primary/30 bg-primary/10 p-4 text-sm text-primary-glow flex items-start gap-3">
              <Check className="h-4 w-4 mt-0.5 shrink-0" />
              <div>
                <div className="font-semibold">Thank you! 🙌</div>
                <p className="mt-1 text-foreground/80">{status.msg}</p>
              </div>
            </div>
          )}
          {status.kind === "error" && (
            <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive-foreground">
              {status.msg}
            </div>
          )}
        </motion.form>
      </section>
    </>
  );
}
