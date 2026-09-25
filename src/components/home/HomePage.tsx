import { ContactForm } from "@/components/home/ContactForm";
import { DawnBar } from "@/components/layout/DawnRibbon";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Reveal } from "@/components/Reveal";
import {
  CHALLENGES,
  PROGRAMS,
  SITE,
  STEPS,
  TESTIMONIAL,
  VALUES,
} from "@/lib/site";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";

export function HomePage() {
  return (
    <div className="bg-paper">
      <SiteHeader inverted />
      <main id="contenu">
        <Hero />
        <Why />
        <Mission />
        <Programs />
        <Journey />
        <Voice />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-foam">
      <img
        src="/images/hero.jpg"
        alt="Jeune femme concentrée devant un ordinateur portable"
        className="hero-ken absolute inset-0 size-full object-cover outline-none"
      />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/70 to-ink/25" />
      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pt-28 pb-28 md:px-8 md:pb-16">
        <div className="hero-copy max-w-3xl">
          <p className="text-xs tracking-[0.28em] text-peach uppercase">
            {SITE.kicker} · YOPOUGON · KORHOGO
          </p>
          <h1 className="font-display mt-4 text-6xl font-extrabold tracking-[-0.05em] text-foam sm:text-7xl md:text-8xl">
            Élan <span className="text-peach">Fêh</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-peach md:text-xl">
            En baoulé, <em>Fêh</em> dit le renouveau, le bien-être, la lumière.
            Nous la mettons entre les mains des jeunes ivoiriens de 15 à 30 ans.
          </p>
          <p className="word-train mt-8 text-2xl text-foam md:text-4xl">
            <span>Inspirer</span>
            <span className="text-ember">·</span>
            <span>Former</span>
            <span className="text-ember">·</span>
            <span>Impacter</span>
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#programmes"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ember px-6 text-sm font-semibold text-foam transition-transform duration-150 active:scale-[0.96]"
            >
              Les trois programmes
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-foam ring-1 ring-foam/40 transition-transform duration-150 active:scale-[0.96]"
            >
              Devenir partenaire
            </a>
          </div>
        </div>
      </div>
      <DawnBar className="absolute right-0 bottom-0 left-0" />
    </section>
  );
}

function Why() {
  return (
    <section id="pourquoi" className="scroll-mt-28 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <Reveal>
          <p className="text-xs tracking-[0.22em] text-lagoon uppercase">
            Pourquoi Élan Fêh
          </p>
          <p className="font-display mt-4 text-[clamp(4.5rem,14vw,9rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-ink">
            60<span className="text-ember">%</span>
          </p>
          <h2 className="font-display mt-4 max-w-lg text-3xl font-bold md:text-4xl">
            de la Côte d'Ivoire a moins de vingt-cinq ans.
          </h2>
          <p className="mt-5 max-w-lg text-mist">
            Une génération majoritaire, encore trop souvent hors des salles
            machine, hors des fermes viables, hors de l'école. Nous travaillons
            là où le chiffre devient un visage : à Yopougon et dans le Poro.
          </p>
        </Reveal>
        <Reveal delay={80}>
          <div className="grid grid-cols-2 gap-3">
            <img
              src="/images/market.jpg"
              alt="Marché ouest-africain vu du ciel, énergie urbaine"
              className="col-span-2 h-48 w-full rounded-3xl object-cover md:h-56"
            />
            <img
              src="/images/fabric.jpg"
              alt="Étoffes wax, matière et couleur"
              className="h-40 w-full rounded-3xl object-cover"
            />
            <img
              src="/images/cashew.jpg"
              alt="Pomme de cajou encore sur l'arbre"
              className="h-40 w-full rounded-3xl object-cover"
            />
          </div>
        </Reveal>
      </div>
      <div className="mx-auto mt-16 grid max-w-6xl gap-4 md:grid-cols-3">
        {CHALLENGES.map((c, i) => (
          <Reveal key={c.title} delay={i * 90}>
            <article className="h-full rounded-3xl bg-foam p-6 shadow-[var(--shadow-border)]">
              <h3 className="font-display text-2xl font-bold">{c.title}</h3>
              <p className="mt-3 text-sm text-mist">{c.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section id="mission" className="scroll-mt-28 bg-ink px-5 py-20 text-foam md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs tracking-[0.22em] text-almond uppercase">Boussole</p>
          <h2 className="font-display mt-3 max-w-3xl text-4xl font-bold md:text-6xl">
            Une jeunesse autonome, leader de son développement.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs tracking-[0.2em] text-peach uppercase">Vision</p>
            <p className="mt-3 text-lg leading-relaxed text-peach">
              Une jeunesse ivoirienne actrice de la transition écologique et
              numérique — pas spectatrice des plans écrits ailleurs.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-xs tracking-[0.2em] text-peach uppercase">Mission</p>
            <p className="mt-3 text-lg leading-relaxed text-peach">
              Offrir aux jeunes de {SITE.ageRange} en situation de vulnérabilité
              des formations pratiques — métiers du numérique, artisanat vert,
              entrepreneuriat — et un accompagnement vers l'emploi ou
              l'auto-emploi.
            </p>
          </Reveal>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">
          {VALUES.map((v) => (
            <li
              key={v.label}
              className="rounded-2xl bg-dusk px-4 py-5 text-center"
            >
              <span
                className={
                  v.tint === "ember"
                    ? "mx-auto mb-3 block h-1.5 w-10 rounded-full bg-ember"
                    : v.tint === "peach"
                      ? "mx-auto mb-3 block h-1.5 w-10 rounded-full bg-peach"
                      : v.tint === "almond"
                        ? "mx-auto mb-3 block h-1.5 w-10 rounded-full bg-almond"
                        : "mx-auto mb-3 block h-1.5 w-10 rounded-full bg-lagoon"
                }
              />
              <span className="font-display text-lg font-bold">{v.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Programs() {
  return (
    <section id="programmes" className="scroll-mt-28 py-8 md:py-12">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-xs tracking-[0.22em] text-lagoon uppercase">
            Trois axes
          </p>
          <h2 className="font-display mt-3 max-w-2xl text-4xl font-bold md:text-5xl">
            Le numérique, la terre, les filles.
          </h2>
        </Reveal>
      </div>
      <div className="mx-auto mt-12 max-w-6xl px-5 md:px-8">
        {PROGRAMS.map((p, i) => (
          <article
            key={p.id}
            id={p.id}
            className="grid items-stretch gap-0 overflow-hidden rounded-[2rem] bg-foam shadow-[var(--shadow-border)] not-last:mb-8 md:grid-cols-2 md:not-last:mb-10"
          >
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <img
                src={p.image}
                alt={p.imageAlt}
                className="h-64 w-full object-cover md:h-full min-h-72"
              />
            </div>
            <div className="flex flex-col justify-center p-7 md:p-10">
              <p className="font-display text-ember text-sm font-bold tracking-[0.2em]">
                {p.roman}
              </p>
              <h3 className="font-display mt-2 text-3xl font-bold md:text-4xl">
                {p.name}
              </h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-lagoon">
                <MapPin className="size-4 shrink-0" />
                {p.place}
              </p>
              <p className="mt-5 text-mist">{p.aim}</p>
              <div className="mt-6 rounded-2xl bg-paper p-4">
                <p className="text-xs tracking-[0.18em] text-ember uppercase">
                  Projet phare
                </p>
                <p className="font-display mt-1 text-xl font-bold">{p.flagship}</p>
                <p className="mt-2 text-sm text-mist">{p.flagshipText}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section
      id="parcours"
      className="scroll-mt-28 relative overflow-hidden px-5 py-20 md:px-8 md:py-28"
    >
      <img
        src="/images/journey.jpg"
        alt="Mains plantant un jeune arbre"
        className="absolute inset-0 size-full object-cover opacity-15 outline-none"
      />
      <div className="absolute inset-0 bg-paper/80" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs tracking-[0.22em] text-lagoon uppercase">
            Le parcours
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold md:text-5xl">
            Accueillir. Former. Lancer.
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <li className="rounded-[1.75rem] bg-foam p-7 shadow-[var(--shadow-border)]">
                <p className="font-display text-5xl font-extrabold text-peach">{s.n}</p>
                <h3 className="font-display mt-4 text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm text-mist">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal>
          <div className="mt-10 overflow-hidden rounded-[1.75rem]">
            <img
              src="/images/solar-wide.jpg"
              alt="Rangées de panneaux solaires, énergie du projet Un Kit, Un Avenir"
              className="h-56 w-full object-cover md:h-72"
            />
          </div>
          <p className="mt-3 text-sm text-mist">
            Les salles Code & Tech' tiennent sur le soleil : deux conteneurs,
            des panneaux, des machines. Pas une promesse hors-sol.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Voice() {
  return (
    <section id="voix" className="scroll-mt-28 bg-peach/30 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <img
            src={TESTIMONIAL.portrait}
            alt={TESTIMONIAL.portraitAlt}
            className="h-[28rem] w-full rounded-[2rem] object-cover object-top"
          />
        </Reveal>
        <Reveal delay={80}>
          <p className="text-xs tracking-[0.22em] text-ember uppercase">
            Une voix · pas un slogan
          </p>
          <blockquote className="font-display mt-5 text-3xl leading-snug font-semibold tracking-tight md:text-4xl">
            {TESTIMONIAL.quote}
          </blockquote>
          <div className="mt-8 flex flex-col gap-1">
            <p className="font-semibold">{TESTIMONIAL.author}</p>
            <p className="text-xs tracking-widest text-mist uppercase">
              {TESTIMONIAL.meta}
            </p>
          </div>
          <div className="mt-8 border-t border-ink/10 pt-6">
            <p className="font-display text-6xl font-extrabold tracking-tight">
              {TESTIMONIAL.figure}
              <span className="text-3xl text-ember">{TESTIMONIAL.unit}</span>
            </p>
            <p className="mt-1 text-sm text-mist">{TESTIMONIAL.figureLabel}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="text-xs tracking-[0.22em] text-lagoon uppercase">
            Écrire au bureau
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold md:text-5xl">
            Un kit, une ferme, une bourse commencent par un message.
          </h2>
          <p className="mt-5 text-mist">
            Mentors, mécènes, familles, jeunes : le siège est à Yopougon,
            Bel-Air. Les formations se tiennent aussi à Korhogo.
          </p>
          <ul className="mt-8 grid gap-4 text-sm">
            <li>
              <p className="text-xs tracking-widest text-lagoon uppercase">Courriel</p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-1 inline-flex items-center gap-1 text-lg font-semibold underline decoration-ember/50 underline-offset-4"
              >
                {SITE.email}
                <ArrowUpRight className="size-4" />
              </a>
            </li>
            <li>
              <p className="text-xs tracking-widest text-lagoon uppercase">Siège</p>
              <p className="mt-1">
                {SITE.address.line}
                <br />
                {SITE.address.city}, {SITE.address.country}
              </p>
            </li>
            <li>
              <p className="text-xs tracking-widest text-lagoon uppercase">
                Zones d'intervention
              </p>
              <p className="mt-1">{SITE.zones.join(" · ")}</p>
            </li>
          </ul>
          <img
            src="/images/tech-class.jpg"
            alt="Salle informatique, une jeune femme au travail"
            className="mt-8 h-48 w-full rounded-3xl object-cover"
          />
        </Reveal>
        <Reveal delay={80}>
          <div className="rounded-[2rem] bg-peach/35 p-6 md:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
