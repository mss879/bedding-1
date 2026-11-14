import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/lib/catalog";
import { site, whatsappLink } from "@/lib/site";
import { Reveal, Stagger, StaggerItem, MaskReveal } from "@/components/anim/Reveal";
import { LineReveal } from "@/components/anim/TextReveal";
import { ParallaxImage } from "@/components/anim/ParallaxImage";
import { ProductRail } from "@/components/home/ProductRail";
import { BookExperienceLink, FragranceAppointmentForm } from "@/components/forms/FragranceAppointmentForm";
import { FRAGRANCE_EXPERIENCES, type FragranceExperience } from "@/lib/fragrance-experiences";

export const metadata: Metadata = {
  title: "Bespoke Perfume, Workshops & Scent Consultations",
  description:
    "Fragrance by appointment: a perfume composed for you alone, discovery workshops at the scent table for small groups, and private one-to-one scent consultations.",
  alternates: { canonical: "/fragrance-experiences" },
  openGraph: {
    title: `Fragrance, by appointment — ${site.name}`,
    description:
      "Bespoke perfume creation, fragrance discovery workshops and private scent consultations.",
    url: `${site.url}/fragrance-experiences`,
    images: [{ url: "/images/editorial/fragrance-workshop.webp", alt: "A fragrance workshop table laid with scent blotters and raw materials" }],
  },
};

type Service = {
  id: FragranceExperience;
  numeral: string;
  lines: [string, string];
  image: string;
  alt: string;
  copy: string;
  expect: string[];
};

// Draft copy for the client's three services (Oct 2026). The format of each —
// how many sittings, group sizes, where they are held — is theirs to confirm.
const SERVICES: Service[] = [
  {
    id: "bespoke",
    numeral: "I",
    lines: ["A perfume that exists", "for one person."],
    image: "/images/editorial/about-atelier.webp",
    alt: "A perfumer's table by a window: amber bottles of raw materials, brass scales and an open notebook",
    copy: "Over a series of sittings, an independent perfumer from our circle listens — to the places you love, the scents you remember and the ones you cannot bear — and composes a fragrance around you, refined blend by blend until it is unmistakably yours.",
    expect: [
      "A first sitting on memory, place and the notes you love — and the ones you don't",
      "Trial blends to wear and live with between sittings",
      "Your formula kept on record, so it can be made again",
      "Finished in a presentation flacon, ready to give or to keep",
    ],
  },
  {
    id: "workshops",
    numeral: "II",
    lines: ["An afternoon at", "the scent table."],
    image: "/images/editorial/fragrance-workshop.webp",
    alt: "A long oak table laid for a workshop: scent blotters in brass holders, sample vials and dishes of cinnamon, rose, oud and jasmine",
    copy: "For a small private group — friends, a celebration, a team. Smell the raw materials perfumery is built on, from Ceylon cinnamon and jasmine to oud and vetiver, learn how a perfume is put together from its first note to its last, then blend a small bottle of your own to take home.",
    expect: [
      "Hosted for small, private groups",
      "Natural raw materials and finished accords to smell side by side",
      "A guided blend of your own, bottled to take home",
      "A gift that is an afternoon rather than an object",
    ],
  },
  {
    id: "consultations",
    numeral: "III",
    lines: ["One hour, one guide,", "the whole library."],
    image: "/images/editorial/contact-boutique.webp",
    alt: "A quiet boutique alcove with fragrance bottles on a travertine tray beneath glass shelves",
    copy: "Tell us how you want to feel and where you will wear it. We narrow the field, test on skin rather than paper, and let each scent settle — so you leave with the one that is already yours, or the three worth living with a little longer.",
    expect: [
      "A one-to-one hour, at a time that suits you",
      "Every scent tried on skin, not only on paper",
      "Vials of your shortlist to take home",
      "Choosing for someone else? Tell us about them instead",
    ],
  },
];

const steps = [
  { title: "Enquire", copy: "Choose an experience and say when suits — the form opens WhatsApp with it all filled in." },
  { title: "Confirm", copy: "We reply personally to agree the date, the place and the details." },
  { title: "Arrive", copy: "Come as you are. The blotters will be ready." },
];

export default async function FragranceExperiencesPage() {
  const fragrance = await getProducts("fragrances");

  return (
    <div className="bg-cream">
      {/* Banner — the Fragrance banner, its clear left third for the title */}
      <section className="relative">
        <div className="relative aspect-[4/3] max-h-[34rem] w-full overflow-hidden xs:aspect-[3/2] sm:aspect-[16/9] md:aspect-[21/9]">
          <Image
            src="/images/banners/fragrances-perfume.webp"
            alt="A dressing table by a window, set with perfume bottles on a mirrored tray"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[70%_50%] md:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/80 to-cream/20 sm:via-cream/55 sm:to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-x">
              <div className="max-w-lg">
                <Reveal>
                  <p className="eyebrow">Fragrance · By appointment</p>
                </Reveal>
                <LineReveal
                  as="h1"
                  animateOnMount
                  delay={0.1}
                  lines={["Scent, composed", "around you."]}
                  className="mt-4 font-display text-[2.3rem] leading-[1.04] xs:text-[2.7rem] md:text-6xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-x pt-8">
        <nav aria-label="Breadcrumb" className="text-[0.72rem] tracking-wide text-ink-soft">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-clay">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/shop?category=fragrances" className="transition-colors hover:text-clay">
                Fragrance
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">
              Fragrance experiences
            </li>
          </ol>
        </nav>
      </div>

      {/* Three ways in */}
      <section className="section-y" aria-label="Three ways in">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Three ways in</p>
            <p className="mt-6 font-display text-[1.65rem] leading-[1.35] text-ink md:text-[2.1rem]">
              A bottle on a shelf is only where fragrance begins. These are the hours spent finding,
              blending and composing the one that belongs to you.
            </p>
            <p className="mt-6 max-w-xl text-[1rem] leading-[1.85] text-ink-soft">
              Each is arranged personally, for one guest or a small group, with the perfumers and
              fragrance guides we work alongside.
            </p>
          </Reveal>

          <Stagger className="self-start divide-y divide-board border-y border-board" stagger={0.08}>
            {SERVICES.map((s) => (
              <StaggerItem key={s.id}>
                <a href={`#${s.id}`} className="group flex items-baseline gap-6 py-6 md:py-7">
                  <span className="w-8 shrink-0 font-display text-lg italic text-clay">{s.numeral}</span>
                  <span className="flex-1">
                    <span className="block font-display text-[1.7rem] leading-tight transition-colors group-hover:text-clay md:text-[2.1rem]">
                      {FRAGRANCE_EXPERIENCES[s.id]}
                    </span>
                  </span>
                  <span aria-hidden className="text-clay transition-transform duration-300 group-hover:translate-y-0.5">
                    ↓
                  </span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* The three services, alternating sides */}
      {SERVICES.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <section
            key={s.id}
            id={s.id}
            className={`scroll-mt-32 section-y ${i % 2 === 0 ? "bg-parchment" : ""}`}
            aria-label={FRAGRANCE_EXPERIENCES[s.id]}
          >
            <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <MaskReveal className={flip ? "lg:order-2" : undefined}>
                <ParallaxImage src={s.image} alt={s.alt} className="aspect-[4/5] w-full rounded-sm" strength={8} />
              </MaskReveal>
              <div>
                <Reveal>
                  <p className="eyebrow">
                    <span className="font-display text-[0.95rem] normal-case italic tracking-normal">
                      {s.numeral}
                    </span>
                    <span aria-hidden className="mx-2.5 text-clay/50">
                      —
                    </span>
                    {FRAGRANCE_EXPERIENCES[s.id]}
                  </p>
                </Reveal>
                <LineReveal
                  as="h2"
                  lines={s.lines}
                  className="mt-5 font-display text-[2.4rem] leading-[1.05] md:text-[3.4rem]"
                />
                <Reveal delay={0.15} className="mt-7 max-w-lg">
                  <p className="text-[1rem] leading-[1.85] text-ink-soft">{s.copy}</p>
                  <p className="mt-8 text-[0.62rem] font-medium tracking-[0.22em] uppercase text-ink">
                    What to expect
                  </p>
                  <ul className="mt-3 divide-y divide-board border-y border-board">
                    {s.expect.map((line) => (
                      <li key={line} className="flex items-start gap-3 py-3 text-sm leading-relaxed text-ink-soft">
                        <span aria-hidden className="mt-[0.6rem] h-px w-3 shrink-0 bg-clay" />
                        {line}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <BookExperienceLink experience={s.id} className="btn btn-solid">
                      Request an appointment
                    </BookExperienceLink>
                    <a
                      href={whatsappLink(`Hello ${site.name}! I'd like to know more about ${FRAGRANCE_EXPERIENCES[s.id]}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline"
                    >
                      Ask on WhatsApp
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      {/* Appointment */}
      <section id="appointment" className="scroll-mt-24 bg-beeswax section-y" aria-label="Request an appointment">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow">By appointment</p>
            </Reveal>
            <LineReveal
              lines={["Tell us when,", "we'll do the rest."]}
              className="mt-5 font-display text-5xl leading-[1.05] md:text-6xl"
            />
            <Stagger className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3" stagger={0.08}>
              {steps.map((step, i) => (
                <StaggerItem key={step.title}>
                  <div className="border-t border-clay/30 pt-5">
                    <span className="font-display text-lg italic text-clay">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-3 font-display text-2xl">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.copy}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <Reveal delay={0.15}>
            <FragranceAppointmentForm />
          </Reveal>
        </div>
      </section>

      {fragrance.length > 0 && (
        <ProductRail
          products={fragrance}
          eyebrow="The library"
          title="Begin with a bottle"
          subtitle="Or a set of vials — the discovery set is credited against your first full bottle."
          moreHref="/shop?category=fragrances"
          moreLabel="All fragrance"
          tone="white"
        />
      )}
    </div>
  );
}
