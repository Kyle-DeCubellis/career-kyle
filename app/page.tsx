import { ResponseCurve, FigModular, FigAnr, FigSensor, FigJoint } from "./components/Figures";

const EMAIL = "kyleopsdev@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/kyledecubellis";

const SPECS = [
  { label: "Years in consumer electronics", value: "15+", source: "Bose, Hatch, Raycon" },
  { label: "Units shipped", value: "5M+", source: "Bose earphone programs" },
  { label: "Revenue of the product line", value: "$1B+", source: "Bose" },
  { label: "Customers reached", value: "1M+", source: "Hatch" },
  { label: "Products in the lineup", value: "30+", source: "Raycon" },
  { label: "Patents granted", value: "10", source: "4 utility, 6 design" },
  { label: "Kickstarter result", value: "7x goal", source: "Raycon" },
  { label: "Manual ops work cut with AI", value: "87%", source: "Raycon product ops" },
];

const ROLES = [
  {
    years: "2021 - now",
    company: "Raycon Global",
    role: "VP of Product, AI",
    body: "I built the product team from scratch and own the P&L for 30+ products: earbuds, headphones, open-ear and bone conduction. We design here and manufacture with partners in China. One launch raised 7x its Kickstarter goal, and I hold 6 design patents for Raycon products.",
    tags: ["P&L", "Team building", "Manufacturing", "AI tools"],
  },
  {
    years: "2020 - 2021",
    company: "Hatch",
    role: "Principal Product Manager",
    body: "Product manager for WiFi and Bluetooth devices at a company with over a million customers and the most-registered baby device in the US.",
    tags: ["WiFi", "Bluetooth", "Connected devices"],
  },
  {
    years: "2012 - 2020",
    company: "Bose Corporation",
    role: "Senior Project Engineer",
    body: "Eight years as an engineer taking earphones from early concept to mass production. 5M+ units shipped on a product line worth over $1B. I hold 4 utility patents from that work, covering noise cancelling, in-ear sensors, cord hardware and modular audio.",
    tags: ["Acoustics", "Manufacturing", "Patents"],
  },
];

const NOTES = [
  {
    title: "Get the spec right early.",
    body: "Vague specs cause most of the problems later on, so I put the time in up front and write things down.",
  },
  {
    title: "Stay close to the factory.",
    body: "Working with overseas manufacturers goes best with clear deadlines and one owner for every task.",
  },
  {
    title: "Treat it as one product.",
    body: "The hardware, firmware and app reach the customer together, so I plan and test them together.",
  },
  {
    title: "Use AI for the busywork.",
    body: "AI sorts customer feedback, tracks competitors and drafts content. People still make the decisions.",
  },
];

const NOW = [
  {
    title: "AI tools for product ops",
    body: "Tools that sort customer feedback, track competitors and produce content. They cut 87% of the manual work.",
  },
  {
    title: "Apps for Bluetooth devices",
    body: "iOS and Android companion apps, built with AI coding tools.",
  },
  {
    title: "Websites for local businesses",
    body: "I build sites for small businesses on the side.",
    href: "https://kyledec.com",
    linkLabel: "kyledec.com",
  },
];

const PATENTS = [
  {
    fig: "FIG. 2",
    number: "US10820088B2",
    title: "Active noise reduction earphone",
    Figure: FigAnr,
  },
  {
    fig: "FIG. 3",
    number: "US10057675B2",
    title: "Integration of sensors into earphones",
    Figure: FigSensor,
  },
  {
    fig: "FIG. 4",
    number: "US9635448B2",
    title: "T-shaped joint in a headphone cord",
    Figure: FigJoint,
  },
  {
    fig: "FIG. 5",
    number: "EP4144099B1",
    title: "Acoustic module for head-worn device",
    Figure: FigModular,
  },
];

const DESIGN_PATENTS = [
  { number: "USD1021870S1", title: "Wireless earbud", year: "2024" },
  { number: "USD1037218S1", title: "Wireless earbud", year: "2024" },
  { number: "USD1024935S1", title: "Charging case", year: "2024" },
  { number: "USD1024936S1", title: "Charging case", year: "2024" },
  { number: "USD1024937S1", title: "Charging case", year: "2024" },
  { number: "USD1038086S1", title: "Wireless speaker", year: "2024" },
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 btn btn-primary"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:px-8">
          <a href="#top" className="flex items-baseline gap-3">
            <span className="font-semibold tracking-tight">Kyle DeCubellis</span>
            <span className="t-label hidden text-muted sm:inline">Product + Hardware</span>
          </a>
          <nav aria-label="Primary" className="flex items-center gap-6 text-[0.9375rem]">
            <a href="#build-log" className="link hidden md:inline">Experience</a>
            <a href="#patents" className="link hidden md:inline">Patents</a>
            <a href="#now" className="link hidden md:inline">Side projects</a>
            <a href={`mailto:${EMAIL}`} className="btn btn-primary !min-h-0 !py-2">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* ── Hero ─────────────────────────────────────── */}
        <section id="top" className="mx-auto max-w-6xl px-5 pb-20 pt-14 md:px-8 md:pb-28 md:pt-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="t-label text-muted">
                VP of Product, AI <span aria-hidden="true">/</span> Raycon <span aria-hidden="true">/</span> Massachusetts
              </p>
              <h1 className="t-display mt-6">
                I&apos;ve spent 15 years building consumer products.
              </h1>
              <p className="t-lead mt-8 max-w-[38rem] text-muted">
                First as an engineer at Bose, then as a product manager at Hatch, and now running
                product at Raycon. Earbuds, headphones, connected devices, and the apps that go
                with them.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href={`mailto:${EMAIL}`} className="btn btn-primary">
                  Email {EMAIL}
                </a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <figure className="lg:col-span-5 lg:self-center">
              <div className="grid-paper border border-rule bg-paper-2 p-4 text-ink sm:p-6">
                <ResponseCurve />
              </div>
              <figcaption className="t-label mt-3 flex justify-between gap-4 text-muted">
                <span>FIG. 1</span>
                <span className="text-right">Target vs. measured response, 20 Hz - 20 kHz</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── 01 Spec sheet ────────────────────────────── */}
        <Section id="spec" n="01" label="By the numbers" title="The highlights.">
          <dl className="border-t border-ink">
            {SPECS.map((s) => (
              <div
                key={s.label}
                className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-b border-rule py-4 sm:grid-cols-[minmax(0,1fr)_7.5rem_10rem]"
              >
                <dt className="flex items-baseline gap-3">
                  <span>{s.label}</span>
                  <span className="leader hidden sm:block" aria-hidden="true" />
                </dt>
                <dd className="text-right font-mono text-xl font-medium tabular-nums tracking-tight sm:text-2xl">
                  {s.value}
                </dd>
                <dd className="col-span-2 text-[0.875rem] text-muted sm:col-span-1 sm:text-right">
                  {s.source}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* ── 02 Build log ─────────────────────────────── */}
        <Section id="build-log" n="02" label="Experience" title="Where I&apos;ve worked.">
          <ol className="border-t border-ink">
            {ROLES.map((r) => (
              <li key={r.company} className="grid gap-4 border-b border-rule py-8 md:grid-cols-[9rem_1fr] md:gap-8 md:py-10">
                <p className="font-mono text-[0.875rem] tabular-nums text-muted md:pt-1.5">{r.years}</p>
                <div>
                  <h3 className="t-h3">{r.company}</h3>
                  <p className="mt-1 text-muted">{r.role}</p>
                  <p className="mt-4 max-w-[62ch]">{r.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${r.company} focus areas`}>
                    {r.tags.map((t) => (
                      <li key={t} className="rounded-[2px] border border-rule px-2 py-1 font-mono text-[0.75rem] text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* ── 03 Operating notes ───────────────────────── */}
        <Section id="notes" n="03" label="How I work" title="A few habits.">
          <ol className="grid gap-x-10 border-t border-ink sm:grid-cols-2">
            {NOTES.map((note, i) => (
              <li key={note.title} className="border-b border-rule py-7">
                <p className="font-mono text-[0.8125rem] text-signal">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="t-h3 mt-2">{note.title}</h3>
                <p className="mt-3 text-muted">{note.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* ── 04 Patents ───────────────────────────────── */}
        <Section
          id="patents"
          n="04"
          label="Patents"
          title="10 granted patents."
          intro="4 utility patents from Bose and 6 design patents from Raycon. Each one links to Google Patents."
        >
          <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {PATENTS.map(({ fig, number, title, Figure }) => (
              <li key={number} className="bg-paper">
                <a
                  href={`https://patents.google.com/patent/${number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col p-6 transition-colors hover:bg-paper-2 md:p-8"
                >
                  <div className="mx-auto w-full max-w-[16rem] text-ink">
                    <Figure />
                  </div>
                  <div className="mt-6 flex items-baseline justify-between gap-4">
                    <span className="t-label text-muted">{fig}</span>
                    <span className="t-label text-muted">Utility / Bose</span>
                  </div>
                  <p className="t-h3 mt-2 !text-[1.125rem]">{title}</p>
                  <p className="mt-1 font-mono text-[0.875rem] text-muted group-hover:text-signal">
                    {number} <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens Google Patents)</span>
                  </p>
                </a>
              </li>
            ))}
          </ul>
          <h3 className="t-label mt-10 text-muted">Design patents / Raycon</h3>
          <ul className="mt-3 border-t border-ink">
            {DESIGN_PATENTS.map((d) => (
              <li key={d.number} className="border-b border-rule">
                <a
                  href={`https://patents.google.com/patent/${d.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1fr_auto] items-baseline gap-4 py-3 transition-colors hover:bg-paper-2 sm:grid-cols-[1fr_10rem_4rem]"
                >
                  <span>{d.title}</span>
                  <span className="font-mono text-[0.875rem] text-muted group-hover:text-signal">
                    {d.number} <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens Google Patents)</span>
                  </span>
                  <span className="hidden text-right font-mono text-[0.875rem] text-muted sm:block">{d.year}</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        {/* ── 05 Now ───────────────────────────────────── */}
        <Section id="now" n="05" label="Side projects" title="What I do on the side.">
          <ul className="border-t border-ink">
            {NOW.map((item) => (
              <li key={item.title} className="grid gap-2 border-b border-rule py-6 md:grid-cols-[18rem_1fr] md:gap-8">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-muted">
                  {item.body}
                  {item.href && (
                    <>
                      {" "}
                      <a href={item.href} className="link text-ink">
                        {item.linkLabel}
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        {/* ── 06 Contact ───────────────────────────────── */}
        <section id="contact" className="border-t border-rule bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <p className="t-label opacity-70">06 / Contact</p>
            <h2 className="t-display mt-6 max-w-[16ch] !text-[clamp(2.25rem,5vw,4rem)]">
              Get in touch.
            </h2>
            <p className="t-lead mt-6 max-w-[40rem] opacity-80">
              Happy to talk about product, hardware, or using AI at work. Email is the best way
              to reach me.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <a
                href={`mailto:${EMAIL}`}
                className="break-all font-mono text-[clamp(1.125rem,2.6vw,1.75rem)] underline decoration-1 underline-offset-[0.25em] hover:text-signal"
              >
                {EMAIL}
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[1.0625rem] underline decoration-1 underline-offset-[0.25em] opacity-80 hover:text-signal hover:opacity-100"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-5 py-6 font-mono text-[0.75rem] text-muted md:px-8">
          <span>&copy; {new Date().getFullYear()} Kyle DeCubellis</span>
          <span>Massachusetts</span>
        </div>
      </footer>
    </>
  );
}

function Section({
  id,
  n,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  n: string;
  label: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="t-label text-muted">
            <span className="text-signal">{n}</span> / {label}
          </p>
          <h2 id={`${id}-title`} className="t-h2 mt-4 max-w-[18ch]">
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-[34ch] text-muted">{intro}</p>}
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
