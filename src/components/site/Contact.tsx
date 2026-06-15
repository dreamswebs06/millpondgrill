import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { Reveal } from "./Reveal";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(80),
  phone: z.string().trim().min(7, "Phone required").max(30),
  email: z.string().trim().email("Invalid email").max(120),
  date: z.string().min(1, "Date required"),
  time: z.string().min(1, "Time required"),
  guests: z.string().min(1).max(3),
  message: z.string().max(500).optional(),
});

export function Contact() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
  }

  return (
    <section id="contact" className="relative py-28 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-20 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 h-96 w-96 rounded-full bg-accent/15 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 grid lg:grid-cols-5 gap-12">
        <Reveal direction="left" className="lg:col-span-2">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">Reservations</span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance leading-tight">
            Ready for <span className="text-gradient-amber">Good Food</span> & Cold Drinks?
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Big group, date night, after-work pint — drop us a line or give us a call. We'll save you the best seat in the house.
          </p>
          <div className="mt-8 space-y-3">
            <a href="tel:+15192020677" className="btn-amber inline-flex items-center gap-3 px-6 py-3.5 rounded-full">
              <Phone className="h-4 w-4" /> +1 519-202-0677
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=2008+Dorchester+Rd,+Dorchester,+ON+N0L+1G2"
              target="_blank" rel="noreferrer"
              className="btn-ghost-warm inline-flex items-center gap-3 px-6 py-3.5 rounded-full ml-0 sm:ml-3"
            >
              <MapPin className="h-4 w-4" /> Get Directions
            </a>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.15} className="lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-3xl p-7 sm:p-10 relative overflow-hidden"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center"
              >
                <div className="mx-auto h-16 w-16 rounded-full bg-primary/20 grid place-items-center mb-5">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-display text-2xl">Reservation Sent!</h3>
                <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                  Thanks — we'll be in touch shortly to confirm. For urgent requests please call us directly.
                </p>
                <button onClick={() => setSent(false)} className="btn-ghost-warm mt-6 px-5 py-2 rounded-full text-sm">
                  Send another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-4">
                <Field name="name" label="Name" error={errors.name} />
                <Field name="phone" label="Phone" type="tel" error={errors.phone} />
                <Field name="email" label="Email" type="email" error={errors.email} className="sm:col-span-2" />
                <Field name="date" label="Date" type="date" error={errors.date} />
                <Field name="time" label="Time" type="time" error={errors.time} />
                <Field name="guests" label="Guests" type="number" defaultValue="2" error={errors.guests} className="sm:col-span-2" />
                <div className="sm:col-span-2">
                  <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Message</label>
                  <textarea
                    name="message"
                    rows={3}
                    className="mt-2 w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-cream focus:outline-none focus:ring-2 focus:ring-primary/60 transition resize-none"
                    placeholder="Birthday, allergies, special request..."
                  />
                </div>
                <button
                  type="submit"
                  className="btn-amber sm:col-span-2 px-6 py-4 rounded-full inline-flex items-center justify-center gap-2 mt-2"
                >
                  <Send className="h-4 w-4" /> Submit Reservation Request
                </button>
              </form>
            )}
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  name, label, type = "text", error, className = "", defaultValue,
}: { name: string; label: string; type?: string; error?: string; className?: string; defaultValue?: string }) {
  return (
    <div className={className}>
      <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        className="mt-2 w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-cream focus:outline-none focus:ring-2 focus:ring-primary/60 transition"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
