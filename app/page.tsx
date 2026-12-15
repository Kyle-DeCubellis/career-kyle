import { ResponseCurve, FigModular, FigAnr, FigSensor, FigJoint } from "./components/Figures";

const EMAIL = "kyleopsdev@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/kyledecubellis";

const SPECS = [
  { label: "Years building product", value: "15+", source: "Bose, Hatch, Raycon" },
  { label: "Units shipped", value: "5M+", source: "Bose earphone programs" },
  { label: "Revenue line supported", value: "$1B+", source: "Bose" },
  { label: "Customers reached", value: "1M+", source: "Hatch" },
  { label: "SKUs in active line", value: "30+", source: "Raycon" },
  { label: "Kickstarter result", value: "7x goal", source: "Raycon" },
  { label: "Ops workload removed with AI", value: "87%", source: "Raycon product ops" },
];

const ROLES = [
  {
    years: "2021 - now",
    company: "Raycon Global",
    role: "VP of Product Strategy & Operations",
    body: "Built the product org from zero. Own the P&L and a 30+ SKU line across earbuds, headphones, open-ear and bone conduction audio, designed in the US and built with manufacturing partners in China. Took a launch to 7x its Kickstarter goal.",
    tags: ["P&L ownership", "Org from zero", "China manufacturing", "AI operations"],
  },
  {
    years: "2020 - 2021",
    company: "Hatch",
    role: "Principal Product Manager",
    body: "Led connected-device product work on WiFi and BLE hardware for a brand with 1M+ customers and the #1 registered baby device in the US.",
    tags: ["IoT", "WiFi + BLE", "Connected hardware"],
  },
  {
    years: "2012 - 2020",
    company: "Bose Corporation",
    role: "Senior Project Engineer",
    body: "Eight years engineering earphones from concept through mass production on a $1B+ revenue line, with 5M+ units shipped. Named inventor on patents covering active noise reduction, in-ear sensors and cord hardware.",
    tags: ["Acoustics", "Mass production", "Patents"],
  },
];

const NOTES = [
  {
    title: "Write the spec before the slide.",
    body: "Ambiguity is the most expensive part in any BOM. Every program starts with a spec a factory can quote against and a test plan that can fail it.",
  },
  {
    title: "Run the factory loop directly.",
    body: "Designing in the US and building overseas works when specs are tight, dates are real and every action item has a named owner on both sides.",
  },
  {
    title: "Ship the system, not the shell.",
    body: "Enclosure, acoustics, firmware, BLE stack and app reach the customer as one product, so they get planned and tested as one.",
  },
  {
    title: "Automate the work, keep the judgment.",
    body: "AI agents handle voice-of-customer analysis, competitive tracking and content pipelines. People keep the calls that need taste.",
  },
];

const NOW = [
  {
    title: "AI-native product operations",
    body: "Automated VOC analysis, competitive intelligence agents and generative content pipelines that removed 87% of the manual workload.",
  },
  {
    title: "Mobile apps for BLE devices",
    body: "Building native iOS and Android companion apps with AI development tools, focused on Bluetooth device integration.",
  },
  {
    title: "Websites for local businesses",
    body: "A small studio designing and shipping fast, well-built sites on Next.js and Vercel.",
    href: "https://kyledec.com",
    linkLabel: "kyledec.com",
  },
];

const PATENTS = [
  {
    fig: "FIG. 2",
    number: "US10820088B2",
    title: "Active noise reduction earphone",
    status: "Granted patent",
    Figure: FigAnr,
  },
  {
    fig: "FIG. 3",
    number: "US9635448B2",
    title: "T-shaped joint in a headphone cord",
    status: "Granted patent",
    Figure: FigJoint,
  },
  {
    fig: "FIG. 4",
    number: "US20170034615A1",
    title: "Integration of sensors into earphones",
    status: "Published application",
    Figure: FigSensor,
  },
  {
    fig: "FIG. 5",
    number: "US20210341762A1",
    title: "Modular acoustic systems",
    status: "Published application",
    Figure: FigModular,
  },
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
            <a href="#now" className="link hidden md:inline">Now</a>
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
                VP of Product <span aria-hidden="true">/</span> Consumer hardware{" "}
                <span aria-hidden="true">/</span> Massachusetts
              </p>
              <h1 className="t-display mt-6">
                I turn prototypes into products that ship by the million.
              </h1>
              <p className="t-lead mt-8 max-w-[38rem] text-muted">
                15+ years taking consumer electronics from the engineering bench to the factory
                floor to the customer, at Bose, Hatch and Raycon. Today I run product with AI
                doing the work of a much larger team.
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
        <Section id="spec" n="01" label="Spec sheet" title="The short version, in numbers.">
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
        <Section id="build-log" n="02" label="Build log" title="Engineer first, then product, then the whole org.">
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
        <Section id="notes" n="03" label="Operating notes" title="How I run a hardware program.">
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
          title="Named inventor on audio hardware patents."
          intro="Selected filings from my engineering years at Bose. Each links to the full record on Google Patents."
        >
          <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {PATENTS.map(({ fig, number, title, status, Figure }) => (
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
                    <span className="t-label text-muted">{status}</span>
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
        </Section>

        {/* ── 05 Now ───────────────────────────────────── */}
        <Section id="now" n="05" label="Now" title="What I'm building outside the day job.">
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
              Building something people hold, wear or hear?
            </h2>
            <p className="t-lead mt-6 max-w-[40rem] opacity-80">
              I&apos;m always up for a conversation about product leadership, hardware programs, and
              putting AI to work inside product operations.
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
          <span>Sheet 1 of 1</span>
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
