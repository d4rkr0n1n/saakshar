import { HeroArt } from "@/components/HeroArt";
import { Layer, Parallax } from "@/components/Parallax";
import { PillarIcon } from "@/components/PillarIcon";
import { PledgeForm } from "@/components/PledgeForm";
import { generations, helpWays, navLinks, pillars, upcoming } from "@/lib/content";

const band = "px-[max(5vw,16px)] py-[clamp(40px,6vw,72px)]";
const wrap = "mx-auto max-w-[1120px]";
const eyebrow = "mb-2 block text-small font-bold uppercase tracking-[0.12em]";
const h2 = "mb-4 font-display text-[clamp(32px,5vw,48px)] leading-[1.1] text-balance";
const h3 = "mb-2 font-display text-[22px] leading-7 text-balance";
const chip = "inline-block rounded-pill border-2 border-[#1a1a2e] px-3 py-1 text-small font-bold";
const tag = `${chip} bg-green text-on-green`;
const card = "rounded-md border-2 border-ink bg-paper p-6 shadow-hard";
const btn = "press inline-flex min-h-12 items-center rounded-md border-2 border-[#1a1a2e] px-5 py-2.5 font-bold no-underline";
/** Highlighter-pen word in a heading. Pass the background and its matching text colour. */
const hl = "rounded-md px-1.5 [box-decoration-break:clone]";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b-2 border-ink bg-paper">
        <nav aria-label="Main" className={`${wrap} flex flex-wrap items-center gap-x-6 gap-y-2 px-[max(5vw,16px)] py-3`}>
          <a href="#top" className="mr-auto font-display text-[26px] leading-8 text-ink no-underline">
            Saakshar<span className="text-green">.</span>
          </a>
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="py-2.5 font-bold text-ink no-underline decoration-saffron decoration-[3px] underline-offset-[6px] hover:underline"
            >
              {l.label}
            </a>
          ))}
          <a href="#help" className={`${btn} min-h-11 bg-saffron px-4 py-2 text-on-saffron`}>
            I’m in
          </a>
        </nav>
      </header>

      <main>
        {/* Hero: signature gradient drifts slower than the card in front of it */}
        <Parallax anchor="top" className="relative overflow-hidden">
          <section id="top" className={`relative isolate ${band} py-[clamp(32px,6vw,80px)]`}>
            <Layer speed={-0.3} className="absolute inset-x-0 -top-[35%] -bottom-[35%] -z-10">
              <div className="h-full w-full bg-[linear-gradient(163deg,var(--saffron-500)_0%,var(--paper-50)_50%,var(--green-600)_100%)]" />
            </Layer>
            <div
              className={`${wrap} grid overflow-hidden rounded-md border-2 border-[#1a1a2e] bg-paper shadow-[8px_8px_0_#1a1a2e] md:grid-cols-2 md:items-center`}
            >
              <div className="p-[clamp(24px,4vw,48px)]">
                <span className={`${chip} -rotate-2 bg-saffron text-on-saffron`}>Education for all. Yes, all.</span>
                <h1 className="mt-6 font-display text-[clamp(40px,7vw,64px)] leading-[1.05] text-balance">
                  Learning is for <mark className={`${hl} bg-saffron text-on-saffron`}>everyone</mark>. No exceptions, no age limit.
                </h1>
                <p className="mt-4 max-w-[68ch] text-lead">
                  When one person learns, the whole family levels up. Saakshar makes sure nobody gets left out of the classroom,
                  whatever their age, language or bank balance.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <a href="#help" className={`${btn} bg-navy text-paper`}>
                    I’m in
                  </a>
                  <a href="#why" className={`${btn} bg-saffron text-on-saffron`}>
                    Why it hits
                  </a>
                </div>
              </div>
              <div className="order-first grid place-items-center self-stretch border-b-2 border-[#1a1a2e] bg-art-ground p-4 md:order-none md:border-b-0 md:border-l-2 md:p-6">
                <HeroArt />
              </div>
            </div>
          </section>
        </Parallax>

        <Parallax className="relative overflow-hidden border-y-2 border-[#1a1a2e] bg-saffron text-on-saffron">
          <Layer speed={0.2} className="pointer-events-none absolute -right-24 top-1/2 -mt-48 size-96 rounded-full bg-white/20" aria-hidden />
          <section id="why" className={`relative ${band}`}>
            <div className={`${wrap} grid gap-8 md:grid-cols-2 md:items-start`}>
              <div>
                <span className={eyebrow}>01 / Why</span>
                <h2 className={h2}>
                  Why it hits <mark className={`${hl} bg-white text-[#1a1a2e]`}>different</mark>
                </h2>
                <p className="mb-4 max-w-[68ch]">
                  If you can read and count, you can follow a doctor’s note, check a bank slip, help with homework and stand up for
                  yourself. That’s how one family’s glow-up becomes a whole community’s.
                </p>
                <p className="max-w-[68ch]">
                  A girl stays in school. A farmer reads a seed packet. A grandma sends her first text. Every one of those wins ripples
                  out to everyone around them.
                </p>
              </div>
              <div className="rounded-md border-2 border-[#1a1a2e] bg-white p-6 text-[#1a1a2e] shadow-hard-fixed md:rotate-1">
                <span className={`${chip} mb-3 bg-[#138808] text-white`}>Fact check</span>
                <strong className="mb-2 block font-display text-heading">A right, not a favour. Period.</strong>
                <p className="mb-4">
                  Article 21A of the Constitution of India, given effect by the Right of Children to Free and Compulsory Education Act,
                  2009, guarantees free and compulsory schooling to every child aged 6 to 14.
                </p>
                <p>The law opens the door. People keep it open: teachers, parents, neighbours and volunteers like you.</p>
              </div>
            </div>
          </section>
        </Parallax>

        <section id="pillars" className={band}>
          <div className={wrap}>
            <span className={eyebrow}>02 / Pillars</span>
            <h2 className={h2}>The big four of education for all</h2>
            <p className="max-w-[68ch] text-muted">Getting kids into school is just the start. These four together make learning actually happen.</p>
            <div className="mt-8 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(230px,1fr))]">
              {pillars.map((p, i) => (
                <article key={p.title} className={card}>
                  <div className="mb-2 flex items-start justify-between">
                    <PillarIcon name={p.icon} />
                    <span className="font-display text-heading text-muted" aria-hidden>
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className={h3}>{p.title}</h3>
                  <p>{p.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="ages" className={`${band} border-t-2 border-ink`}>
          <div className={wrap}>
            <span className={eyebrow}>03 / Every age</span>
            <h2 className={h2}>
              Learning has <mark className={`${hl} bg-green text-on-green`}>no age limit</mark>
            </h2>
            <p className="max-w-[68ch]">Every generation has something to learn and something to teach. Yes, even you.</p>
            <div className="mt-8 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
              {generations.map((g) => (
                <div key={g.tag} className={`${card} border-t-[10px] ${g.border}`}>
                  <span className={`${tag} mb-3`}>{g.tag}</span>
                  <h3 className={h3}>{g.title}</h3>
                  <p>{g.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="next" className={`${band} border-t-2 border-ink bg-art-ground`}>
          <div className={wrap}>
            <span className={eyebrow}>04 / Coming soon</span>
            <h2 className={h2}>What’s cooking</h2>
            <p className="max-w-[68ch]">New stuff we’re building for you. Stay tuned.</p>
            <div className="mt-8 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
              {upcoming.map((u) => (
                <article key={u.title} className={card}>
                  <span className={`${chip} mb-3 bg-saffron text-on-saffron`}>{u.tag}</span>
                  <h3 className="mb-2 font-display text-[28px] leading-9">{u.title}</h3>
                  <p>{u.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Parallax className="relative overflow-hidden border-y-2 border-[#1a1a2e] bg-green text-on-green">
          <Layer speed={-0.18} className="pointer-events-none absolute -left-20 top-1/2 -mt-40 size-80 rounded-full bg-black/10 dark:bg-white/10" aria-hidden />
          <section id="help" className={`relative ${band}`}>
            <div className={`${wrap} grid gap-8 md:grid-cols-2 md:items-start`}>
              <div>
                <span className={eyebrow}>05 / Help</span>
                <h2 className={h2}>
                  How you can <mark className={`${hl} bg-saffron text-on-saffron`}>pull up</mark>
                </h2>
                <p className="mb-6">No classroom needed. Small, steady moves add up, and they count.</p>
                <ol>
                  {helpWays.map((w, i) => (
                    <li key={w.lead} className="mb-4 flex gap-4">
                      <span
                        className="grid size-9 flex-none place-items-center rounded-pill border-2 border-[#1a1a2e] bg-saffron font-bold text-on-saffron"
                        aria-hidden
                      >
                        {i + 1}
                      </span>
                      <span className="pt-1">
                        <strong>{w.lead}</strong> {w.rest}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <PledgeForm />
            </div>
          </section>
        </Parallax>
      </main>

      <footer className={band}>
        <div className={wrap}>
          <p className="font-display text-[clamp(56px,14vw,160px)] leading-none" aria-hidden>
            Saakshar<span className="text-green">.</span>
          </p>
          <div className="mt-6 flex flex-wrap justify-between gap-4 border-t-2 border-ink pt-4">
            <p>
              <strong className="font-display">Saakshar</strong> · Education for all
            </p>
            <p className="text-small text-muted">Built with the Tricolor design system. Made with care for every learner.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
