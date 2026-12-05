import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { photo, type Photo } from "@/content/photos";
import { projects } from "@/content/projects";
import { serviceBySlug } from "@/content/services";
import { areas } from "@/content/areas";
import { reviews } from "@/content/reviews";
import { Button, ArrowIcon } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { LeadForm } from "@/components/LeadForm";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Exterior & Finish Carpentry Contractor, PA` },
  description: "Carpentry and renovation crew from Ephrata, PA: siding, windows, doors, AZEK trim, porches, dormers and built-ins, across Lancaster County and six counties around it.",
  alternates: { canonical: "/" },
};

const h2 = "text-[clamp(2rem,1.4rem+2.2vw,3.2rem)]";
const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

const homeFaqs = [
  { q: "Is the estimate really free?", a: "Yes. We visit, look at the work with you and send a written estimate at no cost and with no obligation to hire us." },
  { q: "Can you price a job from photos?", a: "We can give a rough range from photos, which tells you quickly whether the job fits your budget. The firm price comes after a free visit, when we have measured and checked what is behind the trim." },
  { q: "Where do you work?", a: "We are based in Ephrata and work in seven Pennsylvania counties: Lancaster, Berks, Lebanon, York, Chester, Delaware and Montgomery." },
  { q: "Do you do the whole job or only carpentry?", a: "We do the carpentry ourselves: framing, siding, windows, doors, trim, porches and built-ins. For roofing, electrical, plumbing and HVAC we coordinate licensed trades we work with and tell you who they are." },
  { q: "How does payment work?", a: "The payment schedule is written into the estimate before work starts. Larger jobs are paid in stages tied to finished work, never all up front." },
];

// Services in the order people ask for them, each with the photo that shows it best.
const serviceTiles: [string, string][] = [
  ["siding", "img-7287"],
  ["windows", "img-6729"],
  ["doors", "img-6966"],
  ["porches-decks", "img-6459"],
  ["exterior-trim", "img-3419"],
  ["finish-carpentry", "img-4582"],
  ["built-ins", "img-7992"],
  ["dormers-additions", "img-5546"],
  ["copper-work", "img-4098"],
  ["commercial", "img-7207"],
];

// The same wall photographed before and after, from the camera rolls of real jobs.
const pairs = [
  { before: "img-4995", after: "img-5005", title: "New siding on a brick ranch", note: "Stripped to the sheathing, wrapped and sided in white lap siding with new trim.", href: "/projects/siding-windows-doors-broomall/" },
  { before: "img-3415", after: "img-3421", title: "PVC rake trim on a stucco farmhouse", note: "Weathered wood trim replaced in white PVC that will not rot or need paint.", href: "/projects/pvc-rake-trim-stucco-farmhouse-newtown-square/" },
  { before: "img-6652", after: "img-6655", title: "Rotted window sill rebuilt", note: "The soft wood cut out and a new PVC sill and trim fitted under the window.", href: "/projects/rotted-window-sill-repair-lower-merion/" },
];

const steps = [
  { t: "Send photos or call", d: "Tell us what is going on. With photos we can send a rough price range within one business day." },
  { t: "Free visit", d: "We measure, check the soft spots and tell you what we see, including what can wait." },
  { t: "Written price", d: "Each part of the job priced line by line, with the payment schedule written in." },
  { t: "One crew, start to finish", d: "The same carpenters every day, the site cleaned daily, and a walk-through together at the end." },
];

function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 text-tan ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" />
        </svg>
      ))}
    </span>
  );
}

function Tag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`mono whitespace-nowrap rounded-pill px-3 py-1.5 text-[0.68rem] uppercase backdrop-blur ${dark ? "bg-night/80 text-white" : "bg-white/90 text-night"}`}>{children}</span>
  );
}

function PairImage({ p, label, sizes }: { p: Photo; label: string; sizes: string }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-mist">
      <Image src={p.src} alt={p.alt} fill sizes={sizes} className="object-cover" />
      <span className="absolute left-2.5 top-2.5">
        <Tag dark={label === "Before"}>{label}</Tag>
      </span>
    </div>
  );
}

export default function Home() {
  const before = photo("img-5214");
  const after = photo("img-7281");
  const [lead, second] = reviews;
  const posts = getPosts();

  return (
    <>
      {/* Hero: the promise on the left, one wall before and after on the right */}
      <section className="overflow-hidden bg-paper">
        <div className={`${wrap} grid items-center gap-14 pb-16 pt-10 md:pt-14 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:pb-20 lg:pt-14`}>
          <div>
            <p className="eyebrow hero-rise">Carpentry crew from Ephrata, PA</p>
            <h1 className="hero-rise mt-5 text-[clamp(2.2rem,1.5rem+2.4vw,3.5rem)] leading-[1.06]">
              Siding, windows, porches and trim, built by <span className="it text-tan-ink">one careful crew</span>
            </h1>
            <p className="lede hero-rise-2 mt-6 max-w-xl">
              We work on houses across Lancaster County and the Main Line. Send a few photos and get a rough price within one business day, then a free visit and a written, line-by-line estimate.
            </p>
            <div className="hero-rise-3 mt-9 flex flex-wrap items-center gap-4">
              <Button href="#quote">Send photos for a price</Button>
              <a href={site.phoneHref} className="group inline-flex items-center gap-3 rounded-pill border-2 border-night px-6 py-3.5 font-bold leading-none text-night transition-colors hover:bg-night hover:text-white">
                Call {site.phone}
              </a>
            </div>
            <ul className="hero-rise-3 mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-ink/10 pt-6 text-[0.95rem] text-ink">
              <li>
                <a href={site.google.mapsUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-tan-ink">
                  <Stars />
                  <span>
                    <strong>{site.google.rating.toFixed(1)}</strong> on Google
                  </span>
                </a>
              </li>
              {site.hic && <li>PA HIC #{site.hic}</li>}
              <li>Free written estimates</li>
            </ul>
          </div>

          <figure className="relative pb-10 pl-6 sm:pl-10 lg:pb-12">
            <div className="relative aspect-[5/4] overflow-hidden rounded-card bg-mist shadow-[0_30px_70px_-35px_rgb(18_17_15/0.45)]">
              <Image src={after.src} alt={after.alt} fill priority sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
              <span className="absolute right-4 top-4">
                <Tag>After · {after.month}</Tag>
              </span>
            </div>
            <div className="absolute bottom-0 left-0 w-[50%] sm:w-[42%] overflow-hidden rounded-[16px] border-[5px] border-white bg-mist shadow-[0_20px_40px_-20px_rgb(18_17_15/0.5)]">
              <div className="relative aspect-[4/3]">
                <Image src={before.src} alt={before.alt} fill sizes="(min-width: 1024px) 20vw, 42vw" className="object-cover" />
                <span className="absolute left-2 top-2">
                  <Tag dark>Before · {before.month}</Tag>
                </span>
              </div>
            </div>
            <figcaption className="ml-[54%] mt-4 sm:ml-[46%] text-[0.92rem] leading-snug text-ink-mute">
              The same gambrel wall in Lower Merion: bare boards in May, new lap siding and trim by December.{" "}
              <Link href="/projects/lap-siding-cedar-shake-gambrel-lower-merion/" className="font-semibold text-ink underline decoration-tan decoration-2 underline-offset-4">
                See the job
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Facts: four things a homeowner checks first */}
      <section className="bg-night text-white">
        <dl className={`${wrap} grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4`}>
          {[
            [`${site.google.rating.toFixed(1)} ★`, "Rating on Google"],
            [String(projects.length), "Jobs on this site, with photos"],
            ["7", "Counties around Ephrata"],
            ["1 day", "To answer a call or message"],
          ].map(([v, l]) => (
            <div key={l} className="border-l border-white/15 pl-5">
              <dt className="sr-only">{l}</dt>
              <dd className="display text-[clamp(1.8rem,1.4rem+1.2vw,2.5rem)] font-bold leading-none text-white">{v}</dd>
              <dd className="mt-2 text-[0.92rem] text-white/65">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Services */}
      <section className="bg-mist">
        <div className={`${wrap} py-20 md:py-28`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 className={`mt-3 ${h2}`}>Outside and inside the house</h2>
            </div>
            <p className="max-w-md text-[1.05rem]">The same carpenters do every part, so the siding, the window and the trim around it meet the way they should.</p>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {serviceTiles.map(([slug, ph]) => {
              const sv = serviceBySlug(slug)!;
              const p = photo(ph);
              return (
                <li key={slug}>
                  <Link href={`/${slug}/`} className="group block">
                    <div className="relative aspect-square overflow-hidden rounded-card bg-night sm:aspect-[4/5]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                    </div>
                    <h3 className="mt-4 flex items-center justify-between gap-2 text-[1.1rem] group-hover:text-tan-ink">
                      {sv.name}
                      <span className="shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowIcon />
                      </span>
                    </h3>
                    <p className="mt-1.5 hidden text-[0.92rem] leading-snug text-ink-mute sm:line-clamp-3">{sv.card}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Before and after */}
      <section className="bg-paper">
        <div className={`${wrap} py-20 md:py-28`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Before and after</p>
              <h2 className={`mt-3 max-w-2xl ${h2}`}>The same wall, before we started and when we left</h2>
            </div>
            <p className="max-w-sm text-[1.05rem]">Photos from our own phones. The town and month on each come from the camera.</p>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {pairs.map((x) => {
              const b = photo(x.before);
              const a = photo(x.after);
              return (
                <li key={x.href} className="overflow-hidden rounded-card border border-line bg-cloud">
                  <Link href={x.href} className="group block">
                    <div className="grid grid-cols-2 gap-0.5">
                      <PairImage p={b} label="Before" sizes="(min-width: 768px) 17vw, 50vw" />
                      <PairImage p={a} label="After" sizes="(min-width: 768px) 17vw, 50vw" />
                    </div>
                    <div className="p-5 sm:p-6">
                      <p className="mono text-[0.7rem] uppercase text-tan-ink">
                        {a.place} · {a.month}
                      </p>
                      <h3 className="mt-2 text-[1.2rem] group-hover:text-tan-ink">{x.title}</h3>
                      <p className="mt-2 text-[0.95rem] leading-snug">{x.note}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-10">
            <Button href="/projects/" variant="dark">
              See all {projects.length} projects
            </Button>
          </div>
        </div>
      </section>

      {/* Photo quote: the main conversion point */}
      <section id="quote" className="scroll-mt-28 bg-cloud">
        <div className={`${wrap} grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.25fr] lg:gap-16`}>
          <div>
            <p className="eyebrow">Price from photos</p>
            <h2 className={`mt-3 ${h2}`}>Send a few photos, get a rough price</h2>
            <p className="mt-5 max-w-md text-[1.08rem]">Find out if the job fits your budget before anyone comes out. Take the photos on your phone and add them to the form.</p>
            <ul className="mt-9 space-y-4 text-[1rem]">
              {[
                "One wide shot of the wall, window or room",
                "Close-ups of the rot, gaps or damage",
                "A line about what you want done and the town",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-tan" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-9 max-w-md text-[0.97rem] text-ink-mute">
              Rather talk? Call or text{" "}
              <a href={site.phoneHref} className="font-bold text-ink underline decoration-tan decoration-2 underline-offset-4">
                {site.phone}
              </a>
              , {site.hoursText.toLowerCase()}.
            </p>
          </div>
          <div className="card-white p-6 shadow-[0_24px_60px_-30px_rgb(18_17_15/0.35)] sm:p-9">
            <LeadForm source="home-quote" />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-night text-white on-dark">
        <div className={`${wrap} py-20 md:py-28`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Google reviews</p>
              <h2 className={`mt-3 ${h2}`}>What clients say</h2>
            </div>
            <a href={site.google.mapsUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-3 text-white">
              <Stars />
              <span>
                <strong>{site.google.rating.toFixed(1)}</strong> from {site.google.count} reviews on Google
              </span>
            </a>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            {[lead, second].map((r, i) => (
              <figure key={r.name} className="flex flex-col justify-between rounded-card border border-white/12 bg-white/[0.04] p-7 sm:p-9">
                <blockquote className={i === 0 ? "display text-[clamp(1.15rem,1rem+0.6vw,1.5rem)] font-semibold leading-[1.4] text-white" : "text-[1.05rem]"}>&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-8 flex items-center justify-between gap-4 border-t border-white/12 pt-5">
                  <span className="font-bold text-white">{r.name}</span>
                  <span className="mono text-[0.7rem] uppercase text-beige">{r.date}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Process: a real sequence */}
      <section className="bg-paper">
        <div className={`${wrap} py-20 md:py-28`}>
          <p className="eyebrow">How a job goes</p>
          <h2 className={`mt-3 max-w-2xl ${h2}`}>From the first photo to the final walk-through</h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((s, i) => (
              <li key={s.t} className="border-t-2 border-night pt-6">
                <span className="mono text-[0.8rem] text-tan-ink">Step {i + 1}</span>
                <h3 className="mt-2 text-[1.25rem]">{s.t}</h3>
                <p className="mt-2 text-[0.98rem]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Service area */}
      <section className="bg-mist">
        <div className={`${wrap} grid gap-8 py-14 md:py-16 lg:grid-cols-[1fr_1.6fr] lg:items-center lg:gap-14`}>
          <div>
            <p className="eyebrow">Service area</p>
            <h2 className="mt-3 text-[clamp(1.6rem,1.3rem+1vw,2.1rem)]">Based in Ephrata, working in seven counties</h2>
            <p className="mt-3 max-w-md text-[0.98rem] text-ink-mute">
              Town not listed? Call{" "}
              <a href={site.phoneHref} className="font-bold text-ink underline decoration-tan decoration-2 underline-offset-4">
                {site.phone}
              </a>{" "}
              and ask.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/service-area/${a.slug}/`}
                  className="inline-flex items-center gap-2 rounded-pill border border-ink/15 bg-white px-4 py-2.5 text-[0.95rem] font-semibold text-ink transition-colors hover:border-night hover:bg-night hover:text-white"
                >
                  {a.name.replace(" County", "")}
                  <span className="mono text-[0.66rem] font-medium uppercase opacity-60">{a.drive === "Home base" ? "home" : a.drive.replace("About ", "").replace(" minutes", " min").replace("an hour and a quarter", "1¼ hr").replace("an hour", "1 hr")}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/service-area/" className="inline-flex items-center gap-2 rounded-pill bg-night px-4 py-2.5 text-[0.95rem] font-semibold text-white hover:bg-coal">
                All areas <ArrowIcon />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Guides from the blog */}
      <section className="bg-paper">
        <div className={`${wrap} py-20 md:py-24`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Guides</p>
              <h2 className={`mt-3 ${h2}`}>Before you hire anyone, read this</h2>
            </div>
            <Link href="/blog/" className="mono text-[0.8rem] uppercase text-ink underline decoration-tan decoration-2 underline-offset-[6px]">
              All {posts.length} guides
            </Link>
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}/`} className="group block">
                  {p.hero && (
                    <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-mist">
                      <Image src={photo(p.hero).src} alt={photo(p.hero).alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    </div>
                  )}
                  <p className="mono mt-5 text-[0.7rem] uppercase text-tan-ink">
                    {serviceBySlug(p.service)?.name ?? "Guide"} · {Math.max(3, Math.round(p.words / 230))} min read
                  </p>
                  <h3 className="mt-2 text-[1.25rem] group-hover:text-tan-ink">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 text-[0.97rem]">{p.excerpt.replace(/[.,;:]\.\.\.$/, "...")}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cloud">
        <div className={`${wrap} py-20 md:py-24`}>
          <Faq title="Before you call" items={homeFaqs} />
        </div>
      </section>

      {/* Final call to action */}
      <section className="relative isolate overflow-hidden bg-night text-white on-dark">
        <Image src={photo("img-6936").src} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/85 to-night/50" />
        <div className={`${wrap} py-20 md:py-28`}>
          <h2 className={`max-w-3xl ${h2}`}>Tell us what the house needs</h2>
          <p className="mt-5 max-w-xl text-[1.1rem]">Rot under a window, a door that drags, siding that is done. Send photos for a rough price, or call and we will come and look.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="#quote">Send photos for a price</Button>
            <Button href={site.phoneHref} variant="outline-light">
              Call {site.phone}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
