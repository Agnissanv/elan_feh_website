import { Button } from "@/components/ui/button";
import { SITE, SUBJECTS } from "@/lib/site";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const consent = data.get("consent");

    if (!name || !email || !message || !consent) {
      toast.error("Complétez le nom, l'e-mail, le message et le consentement.");
      return;
    }

    setBusy(true);
    const body = encodeURIComponent(
      `Nom : ${name}\nE-mail : ${email}\nTéléphone : ${String(data.get("phone") ?? "")}\nSujet : ${subject}\n\n${message}`,
    );
    const href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject || "Contact Élan Fêh")}&body=${body}`;
    window.location.href = href;
    setSent(true);
    setBusy(false);
    toast.success("Votre client e-mail s'ouvre avec le message prêt.");
    form.reset();
  }

  if (sent) {
    return (
      <div className="rounded-3xl bg-almond/40 p-8 text-ink">
        <p className="font-display text-2xl font-bold">Message prêt.</p>
        <p className="mt-2 text-sm text-mist">
          Si l'e-mail ne s'est pas ouvert, écrivez-nous directement à{" "}
          <a className="underline decoration-ember underline-offset-3" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          .
        </p>
        <Button className="mt-6" tone="ink" onClick={() => setSent(false)}>
          Écrire un autre message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <label className="grid gap-1.5 text-sm font-medium">
        Nom et prénom
        <input
          name="name"
          required
          autoComplete="name"
          className="min-h-12 rounded-2xl bg-foam px-4 text-base font-normal shadow-[var(--shadow-border)] outline-none focus:ring-2 focus:ring-ember"
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          E-mail
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="min-h-12 rounded-2xl bg-foam px-4 text-base font-normal shadow-[var(--shadow-border)] outline-none focus:ring-2 focus:ring-ember"
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Téléphone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            className="min-h-12 rounded-2xl bg-foam px-4 text-base font-normal shadow-[var(--shadow-border)] outline-none focus:ring-2 focus:ring-ember"
          />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-medium">
        Sujet
        <select
          name="subject"
          className="min-h-12 rounded-2xl bg-foam px-4 text-base font-normal shadow-[var(--shadow-border)] outline-none focus:ring-2 focus:ring-ember"
          defaultValue={SUBJECTS[0]}
        >
          {SUBJECTS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Message
        <textarea
          name="message"
          required
          rows={5}
          className="rounded-2xl bg-foam px-4 py-3 text-base font-normal shadow-[var(--shadow-border)] outline-none focus:ring-2 focus:ring-ember"
        />
      </label>
      <label className="flex items-start gap-3 text-sm text-mist">
        <input
          name="consent"
          type="checkbox"
          required
          className="mt-1 size-4 accent-ember"
        />
        <span>
          J'accepte que mes données soient utilisées pour me recontacter, selon la{" "}
          <a href="/confidentialite" className="text-lagoon underline underline-offset-3">
            politique de confidentialité
          </a>
          .
        </span>
      </label>
      <Button type="submit" tone="ember" disabled={busy} className="mt-2 w-full sm:w-auto">
        Envoyer le message
      </Button>
    </form>
  );
}
