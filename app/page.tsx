import { HeroArt } from "@/components/HeroArt";
import { Layer, Parallax } from "@/components/Parallax";
import { PillarIcon } from "@/components/PillarIcon";
import { PledgeForm } from "@/components/PledgeForm";
import { generations, helpWays, navLinks, pillars } from "@/lib/content";

const band = "px-[max(5vw,16px)] py-[clamp(40px,6vw,72px)]";
const wrap = "mx-auto max-w-[1120px]";
const h2 = "mb-4 font-display text-heading text-balance";
const h3 = "mb-2 font-display text-[22px] leading-7 text-balance";
const tag = "inline-block rounded-pill bg-green px-3 py-1 text-small text-on-green";
const btn = "inline-flex min-h-12 items-center rounded-md border-2 border-navy px-5 py-2.5 font-bold no-underline";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-paper">
        <nav aria-label="Main" className={`${wrap} flex flex-wrap items-center gap-x-6 gap-y-2 px-[max(5vw,16px)] py-3`}>
          <a href="#top" className="mr-auto font-display text-[22px] leading-7 text-ink no-underline">
            Saakshar
          </a>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="py-2.5 text-ink no-underline hover:text-navy hover:underline">
              {l.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {/* Hero: signature gradient drifts slower than the card in front of it */}
        <Parallax anchor="top" className="relative overflow-hidden">
          <section id="top" className={`relative isolate ${band} py-[clamp(32px,6vw,80px)]`}>
            <Layer speed={-0.3} className="absolute inset-x-0 -top-[35%] -bottom-[35%] -z-10">
              <div className="h-full w-full bg-[linear-gradient(163deg,var(--saffron-500)_0%,var(--paper-50)_50%,var(--green-600)_100%)]" />
            </Layer>
            <div className={`${wrap} grid overflow-hidden rounded-md bg-paper shadow-[0_4px_24px_#0000001f] md:grid-cols-2 md:items-center`}>
              <div className="p-[clamp(24px,4vw,48px)]">
                <span className={tag}>Education for all</span>
                <h1 className="mt-4 font-display text-[clamp(36px,6vw,48px)] leading-[1.15] text-balance">
                  Every child, every elder, every learner deserves to read the world.
                </h1>
                <p className="mt-4 max-w-[68ch] text-lead">
                  Learning opens doors for a whole family, not just one person. Saakshar is a call to make sure no one is left outside
                  the classroom, whatever their age, language or means.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#help" className={`${btn} bg-navy text-paper`}>
                    Make a pledge
                  </a>
                  <a href="#why" className={`${btn} text-navy`}>
                    Why it matters
                  </a>
                </div>
              </div>
              <div className="order-first grid place-items-center self-stretch bg-art-ground p-4 md:order-none md:p-6">
                <HeroArt />
              </div>
            </div>
          </section>
        </Parallax>

        <Parallax className="relative overflow-hidden bg-saffron text-on-saffron">
          <Layer speed={0.2} className="pointer-events-none absolute -right-24 top-1/2 -mt-48 size-96 rounded-full bg-white/20" aria-hidden />
          <section id="why" className={`relative ${band}`}>
            <div className={`${wrap} grid gap-8 md:grid-cols-2 md:items-start`}>
              <div>
                <h2 className={h2}>Why it matters</h2>
                <p className="mb-4 max-w-[68ch]">
                  A person who can read and count can follow a doctor’s note, check a bank slip, help a child with homework and speak up
                  for themselves. Education is how one family’s progress becomes a whole community’s.
                </p>
                <p className="max-w-[68ch]">
                  When a girl stays in school, when a farmer learns to read a seed packet, when a grandmother sends her first message on a
                  phone, the change reaches everyone around them.
                </p>
              </div>
              <div className="rounded-md bg-white p-6 text-[#1a1a2e]">
                <strong className="mb-2 block font-display text-heading">A right, not a favour</strong>
                <p className="mb-4">
                  Article 21A of the Constitution of India, given effect by the Right of Children to Free and Compulsory Education Act,
                  2009, guarantees free and compulsory schooling to every child aged 6 to 14.
                </p>
                <p>The law opens the door. People keep it open: teachers, parents, neighbours and volunteers.</p>
              </div>
            </div>
          </section>
        </Parallax>

        <section id="pillars" className={band}>
          <div className={wrap}>
            <h2 className={h2}>Four pillars of education for all</h2>
            <p className="max-w-[68ch] text-muted">Getting children into school is the start. These four together make learning real.</p>
            <div className="mt-6 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(230px,1fr))]">
              {pillars.map((p) => (
                <article key={p.title} className="rounded-md border border-line bg-paper p-6">
                  <PillarIcon name={p.icon} />
                  <h3 className={h3}>{p.title}</h3>
                  <p>{p.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="ages" className={`${band} border-t border-line`}>
          <div className={wrap}>
            <h2 className={h2}>Learning at every age</h2>
            <p className="max-w-[68ch]">Education for all means all ages. Each generation has something to learn, and something to teach.</p>
            <div className="mt-6 grid gap-8 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
              {generations.map((g) => (
                <div key={g.tag} className={`border-t-4 pt-4 ${g.border}`}>
                  <span className={`${tag} mb-3`}>{g.tag}</span>
                  <h3 className={h3}>{g.title}</h3>
                  <p>{g.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Parallax className="relative overflow-hidden bg-green text-on-green">
          <Layer speed={-0.18} className="pointer-events-none absolute -left-20 top-1/2 -mt-40 size-80 rounded-full bg-white/10" aria-hidden />
          <section id="help" className={`relative ${band}`}>
            <div className={`${wrap} grid gap-8 md:grid-cols-2 md:items-start`}>
              <div>
                <h2 className={h2}>How you can help</h2>
                <p className="mb-4">You don’t need a classroom to teach. Small, steady help adds up.</p>
                <ul className="list-disc pl-5">
                  {helpWays.map((w) => (
                    <li key={w.lead} className="mb-3">
                      <strong>{w.lead}</strong> {w.rest}
                    </li>
                  ))}
                </ul>
              </div>
              <PledgeForm />
            </div>
          </section>
        </Parallax>
      </main>

      <footer className={`${band} border-t border-line`}>
        <div className={`${wrap} flex flex-wrap justify-between gap-4`}>
          <p>
            <strong className="font-display">Saakshar</strong> · Education for all
          </p>
          <p className="text-small text-muted">Built with the Tricolor design system.</p>
        </div>
      </footer>
    </>
  );
}
