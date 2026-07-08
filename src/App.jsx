import { ArrowDown, DraftingCompass, Hammer, ShieldCheck } from "lucide-react";
import logo from "../logo.png";

const valueCards = [
  {
    title: "Protect the Legacy",
    copy: "Clarify the story, values, and reputation that made the company worth carrying forward.",
    Icon: ShieldCheck,
  },
  {
    title: "Simplify the Business Side",
    copy: "Identify the bottlenecks with estimates, admin, leads, photos, follow-ups, and tools.",
    Icon: DraftingCompass,
  },
  {
    title: "Build the Next Chapter",
    copy: "Use Kane’s answers to create a clear website, AI, estimating, and growth blueprint.",
    Icon: Hammer,
  },
];

function scrollToLegacy() {
  document.getElementById("legacy-section")?.scrollIntoView({ behavior: "smooth" });
}

function BackgroundAtmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(125,18,24,0.32),transparent_31%),radial-gradient(circle_at_78%_24%,rgba(212,166,74,0.18),transparent_26%),linear-gradient(135deg,#070606_0%,#111_42%,#080707_100%)]" />
      <div className="concrete-texture absolute inset-0 opacity-[0.18]" />
      <div className="blueprint-grid absolute -inset-16 animate-drift opacity-[0.22]" />
      <div className="construction-lines absolute inset-0 opacity-[0.13]" />
      <div className="absolute left-1/2 top-0 h-full w-28 -translate-x-1/2 animate-sweep bg-gradient-to-r from-transparent via-[#d4a64a]/20 to-transparent blur-md" />
      <div className="absolute bottom-[-18rem] left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-ember/20 blur-3xl" />
    </div>
  );
}

function ValueCard({ title, copy, Icon, delay }) {
  return (
    <article
      className="group border border-white/10 bg-white/[0.045] p-5 shadow-[0_22px_80px_rgba(0,0,0,0.32)] backdrop-blur-md transition duration-300 hover:border-legacyGold/45 hover:bg-white/[0.065] sm:p-6"
      style={{ animation: `rise 900ms ease-out ${delay}ms both` }}
    >
      <div className="mb-5 flex h-10 w-10 items-center justify-center border border-legacyGold/40 bg-black/30 text-legacyGold shadow-[0_0_30px_rgba(212,166,74,0.12)]">
        <Icon size={20} strokeWidth={1.8} />
      </div>
      <h3 className="text-base font-semibold text-white sm:text-lg">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-zinc-300 sm:text-[0.95rem]">{copy}</p>
    </article>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-obsidian text-white">
      <section className="relative isolate flex min-h-screen items-center px-5 py-10 sm:px-8 lg:px-10">
        <BackgroundAtmosphere />
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
          <p className="mb-5 animate-rise text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-legacyGold/90 sm:text-xs">
            Private Legacy Intake
          </p>

          <div className="relative mb-8 flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56 lg:h-64 lg:w-64">
            <div className="absolute inset-0 animate-pulseGlow rounded-full border border-legacyGold/35 shadow-legacy" />
            <div className="absolute inset-5 rounded-full border border-ember/45 bg-black/35 shadow-[inset_0_0_42px_rgba(212,166,74,0.08)]" />
            <img
              src={logo}
              alt="Carreon Construction LLC logo"
              className="relative z-10 w-32 drop-shadow-[0_22px_45px_rgba(0,0,0,0.68)] sm:w-40 lg:w-48"
            />
          </div>

          <div className="max-w-4xl">
            <h1 className="animate-rise text-4xl font-semibold leading-[1.03] text-white [animation-delay:120ms] sm:text-6xl lg:text-7xl">
              What Your Family Built Matters.
            </h1>
            <p className="mx-auto mt-6 max-w-3xl animate-rise text-base leading-8 text-zinc-300 [animation-delay:220ms] sm:text-lg lg:text-xl">
              Carreon Construction was not built from a shortcut. It was built through work, sacrifice,
              craftsmanship, reputation, and pride. This private experience is about honoring what has
              already been built — and shaping the next chapter with a system that helps the business grow
              without pulling Kane away from the craft.
            </p>
          </div>

          <div className="mt-10 grid w-full gap-4 sm:grid-cols-3 lg:mt-12">
            {valueCards.map((card, index) => (
              <ValueCard key={card.title} {...card} delay={280 + index * 120} />
            ))}
          </div>

          <div className="mt-10 flex animate-rise flex-col items-center [animation-delay:680ms]">
            <button
              type="button"
              onClick={scrollToLegacy}
              className="group inline-flex min-h-14 items-center justify-center gap-3 border border-legacyGold/65 bg-legacyGold px-6 py-4 text-sm font-bold uppercase tracking-[0.14em] text-black shadow-[0_0_36px_rgba(212,166,74,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#e4bd67] focus:outline-none focus:ring-2 focus:ring-legacyGold focus:ring-offset-2 focus:ring-offset-obsidian sm:px-8"
            >
              Begin the Legacy Intake
              <ArrowDown size={18} strokeWidth={2.2} className="transition group-hover:translate-y-0.5" />
            </button>
            <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-400">
              This is not about changing the craft. It is about protecting it.
            </p>
          </div>
        </div>
      </section>

      <section
        id="legacy-section"
        className="relative isolate flex min-h-screen items-center border-t border-white/10 bg-[#0b0a0a] px-5 py-20 sm:px-8 lg:px-10"
      >
        <BackgroundAtmosphere />
        <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
          <p className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-legacyGold/85 sm:text-xs">
            Intake Preview
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-5xl">Section 2: The Legacy</h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
            Next, we’ll ask questions about how Carreon Construction started, what the family story means,
            and what parts of the legacy Kane wants to protect.
          </p>
        </div>
      </section>
    </main>
  );
}
