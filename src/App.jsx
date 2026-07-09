import { ArrowDown, ArrowLeft, ArrowRight, Check, DraftingCompass, Hammer, ShieldCheck } from "lucide-react";
import { useState } from "react";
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

const legacyQuestions = [
  {
    question: "What do you know about how your dad started Carreon Construction?",
    helper:
      "Think about the beginning — where it started, what he had to overcome, and what made him keep going.",
  },
  {
    question: "What sacrifices did he make to build the company?",
    helper: "This can be work, family, time, money, pressure, risk, or anything you know he carried.",
  },
  {
    question: "What do you think people respected most about him or the business?",
    helper: "Was it his work ethic, honesty, skill, toughness, dependability, quality, or something else?",
  },
  {
    question: "What parts of the company’s story make you proud?",
    helper:
      "This can be a memory, a type of work, the family name, the reputation, or the fact that it still exists today.",
  },
  {
    question: "What parts of that legacy do you want to protect?",
    helper: "What should never be lost as the business grows or modernizes?",
  },
  {
    question: "When someone hears ‘Carreon Construction,’ what do you want them to feel?",
    helper: "Trust, strength, craftsmanship, family, pride, quality, dependability — define the feeling.",
  },
];

const craftQuestions = [
  {
    question: "What type of work do you personally enjoy doing the most?",
    helper: "Think about the work that makes you feel locked in — the jobs where the craft actually feels good.",
  },
  {
    question: "What type of projects does Carreon Construction do best?",
    helper:
      "This could be additions, bathrooms, remodels, framing, roofing, sheetrock, painting, full homes, man caves, or custom rooms.",
  },
  {
    question: "What projects usually make the most money or feel most worth the effort?",
    helper: "Think about the jobs that are profitable, smooth, respected, and worth saying yes to again.",
  },
  {
    question: "What projects drain the most time, energy, or patience?",
    helper: "Be honest here. Some jobs make money but create stress. Some jobs are not worth the headache.",
  },
  {
    question: "What do you want the company to be known for over the next few years?",
    helper:
      "This is about positioning. If people in Acadiana knew Carreon Construction for one main thing, what should that be?",
  },
  {
    question: "Which projects do you want more of?",
    helper: "These are the jobs the future website, estimate system, photos, and content should help attract.",
  },
  {
    question: "Which projects do you want less of?",
    helper: "These are the jobs the system should help filter out or deprioritize.",
  },
];

const businessRealityQuestions = [
  {
    question: "What is currently the most frustrating part of running the business?",
    helper:
      "Think estimates, calls, customers, scheduling, materials, QuickBooks, employees, cash flow, photos, reviews, or social media.",
  },
  {
    question: "What takes the longest that should be faster?",
    helper:
      "This could be estimating, returning calls, finding old job info, writing proposals, sending invoices, or following up.",
  },
  {
    question: "What business tasks do you usually avoid or put off?",
    helper: "No judgment. This helps show where a system can take pressure off you.",
  },
  {
    question: "What causes the most stress right now?",
    helper: "Choose the thing that drains the most mental energy.",
  },
  {
    question: "Where do most leads come from today?",
    helper:
      "Facebook, referrals, repeat customers, calls, texts, Google, word of mouth, contractors, or something else.",
  },
  {
    question: "How do you currently track leads, jobs, and follow-ups?",
    helper: "Texts, memory, notebook, Facebook messages, QuickBooks, paper, spreadsheet, or no real system.",
  },
  {
    question: "How long does it usually take to create and send an estimate?",
    helper: "Be honest. Same day, a few days, a week, longer?",
  },
  {
    question: "What usually slows the estimate process down?",
    helper:
      "Missing photos, unclear scope, materials pricing, labor time, customer changes, writing it up, or just being busy?",
  },
  {
    question: "What parts of QuickBooks or bookkeeping feel confusing, annoying, or too expensive?",
    helper: "This helps decide whether QuickBooks Plus is enough or whether the current plan is actually needed.",
  },
  {
    question: "What would you gladly hand off if you trusted someone to handle it right?",
    helper:
      "Photos, posts, website updates, estimate wording, lead organization, review requests, follow-ups, admin, or tool setup.",
  },
];

function scrollToLegacy() {
  document.getElementById("legacy-section")?.scrollIntoView({ behavior: "smooth" });
}

function scrollToCraft() {
  document.getElementById("craft-section")?.scrollIntoView({ behavior: "smooth" });
}

function scrollToBusinessReality() {
  document.getElementById("business-reality-section")?.scrollIntoView({ behavior: "smooth" });
}

function scrollToFutureVision() {
  document.getElementById("future-vision-section")?.scrollIntoView({ behavior: "smooth" });
}

function BackgroundAtmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_14%,rgba(125,18,24,0.32),transparent_30%),radial-gradient(circle_at_82%_22%,rgba(212,166,74,0.17),transparent_27%),radial-gradient(circle_at_50%_105%,rgba(61,9,12,0.7),transparent_36%),linear-gradient(135deg,#050505_0%,#111111_44%,#070606_100%)]" />
      <div className="concrete-texture absolute inset-0 opacity-[0.19]" />
      <div className="blueprint-grid absolute -inset-20 animate-drift opacity-[0.23]" />
      <div className="construction-lines absolute inset-0 opacity-[0.13]" />
      <div className="absolute left-1/2 top-0 h-full w-24 -translate-x-1/2 animate-sweep bg-gradient-to-r from-transparent via-[#d4a64a]/20 to-transparent blur-md" />
      <div className="absolute bottom-[-16rem] left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-ember/20 blur-3xl" />
    </div>
  );
}

function LogoMark() {
  return (
    <div className="relative mb-7 flex h-40 w-40 items-center justify-center sm:h-52 sm:w-52 lg:h-60 lg:w-60">
      <div className="absolute inset-0 animate-pulseGlow rounded-full border border-legacyGold/35 shadow-legacy" />
      <div className="absolute inset-4 rounded-full border border-ember/45 bg-black/35 shadow-[inset_0_0_42px_rgba(212,166,74,0.08)]" />
      <div className="absolute inset-9 rounded-full border border-white/10 bg-[#090808]/80 backdrop-blur-sm" />
      <img
        src={logo}
        alt="Carreon Construction LLC logo"
        className="relative z-10 w-28 drop-shadow-[0_22px_45px_rgba(0,0,0,0.75)] sm:w-40 lg:w-48"
      />
    </div>
  );
}

function ValueCard({ title, copy, Icon, delay }) {
  return (
    <article
      className="group border border-white/10 bg-white/[0.045] p-5 text-left shadow-[0_22px_80px_rgba(0,0,0,0.32)] backdrop-blur-md transition duration-300 hover:border-legacyGold/45 hover:bg-white/[0.065] sm:p-6"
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

function ProgressBar({ current, total, label }) {
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between gap-4 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-zinc-400 sm:text-xs">
        <span className="text-legacyGold">
          {label} Question {current + 1} of {total}
        </span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="h-1.5 overflow-hidden bg-white/10 shadow-[inset_0_0_18px_rgba(0,0,0,0.55)]">
        <div
          className="h-full bg-gradient-to-r from-ember via-legacyGold to-[#f0cc78] shadow-[0_0_24px_rgba(212,166,74,0.7)] transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

function QuestionCard({
  activeQuestion,
  answer,
  currentIndex,
  total,
  progressLabel,
  finalButtonLabel,
  answerLabel,
  onAnswerChange,
  onBack,
  onNext,
}) {
  const isFirst = currentIndex === 0;
  const isFinal = currentIndex === total - 1;

  return (
    <article
      key={activeQuestion.question}
      className="question-card relative mt-8 overflow-hidden border border-white/10 bg-[#0d0c0b]/80 p-5 text-left shadow-[0_28px_120px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:p-8 lg:p-10"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-legacyGold/70 to-transparent" />
      <div className="absolute -right-24 -top-24 h-52 w-52 rounded-full bg-legacyGold/10 blur-3xl" />
      <div className="absolute -bottom-28 -left-24 h-56 w-56 rounded-full bg-ember/20 blur-3xl" />

      <div className="relative">
        <ProgressBar current={currentIndex} total={total} label={progressLabel} />
        <h3 className="mt-8 text-2xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
          {activeQuestion.question}
        </h3>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-300 sm:text-base">{activeQuestion.helper}</p>

        <label className="mt-8 block">
          <span className="sr-only">{answerLabel}</span>
          <textarea
            value={answer}
            onChange={(event) => onAnswerChange(event.target.value)}
            placeholder="Write what feels true. Short notes are fine. Full stories are welcome."
            className="min-h-56 w-full resize-y border border-white/10 bg-black/35 p-4 text-base leading-7 text-white outline-none transition duration-300 placeholder:text-zinc-600 focus:border-legacyGold/70 focus:bg-black/50 focus:shadow-[0_0_32px_rgba(212,166,74,0.12)] sm:min-h-64 sm:p-5"
          />
        </label>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            disabled={isFirst}
            className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] text-zinc-200 transition duration-300 hover:border-legacyGold/40 hover:bg-white/[0.07] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/10 disabled:hover:bg-white/[0.04] sm:w-auto"
          >
            <ArrowLeft size={17} />
            Back
          </button>
          <button
            type="button"
            onClick={onNext}
            className="group inline-flex min-h-12 items-center justify-center gap-3 border border-legacyGold/60 bg-legacyGold px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] text-black shadow-[0_0_34px_rgba(212,166,74,0.24)] transition duration-300 hover:-translate-y-0.5 hover:border-[#efc96d] hover:bg-[#e4bd67] focus:outline-none focus:ring-2 focus:ring-legacyGold focus:ring-offset-2 focus:ring-offset-obsidian sm:w-auto"
          >
            {isFinal ? finalButtonLabel : "Next"}
            {isFinal ? (
              <Check size={17} strokeWidth={2.3} />
            ) : (
              <ArrowRight size={17} strokeWidth={2.3} className="transition group-hover:translate-x-0.5" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

function LegacyCompletion() {
  return (
    <div className="question-card relative mt-10 overflow-hidden border border-legacyGold/25 bg-[#0d0c0b]/85 p-6 text-center shadow-[0_30px_130px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-10 lg:p-12">
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-legacyGold to-transparent" />
      <div className="absolute left-1/2 top-8 h-36 w-36 -translate-x-1/2 rounded-full bg-legacyGold/15 blur-3xl" />
      <div className="relative mx-auto flex h-16 w-16 items-center justify-center border border-legacyGold/50 bg-black/35 text-legacyGold shadow-[0_0_44px_rgba(212,166,74,0.22)]">
        <Check size={28} strokeWidth={2} />
      </div>
      <h3 className="relative mt-7 text-3xl font-semibold text-white sm:text-5xl">Legacy Foundation Captured</h3>
      <p className="relative mx-auto mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
        These answers will become the foundation of the Carreon Construction story — the part of the blueprint
        that explains why this company matters, what it stands for, and what should be protected as it grows.
      </p>
      <button
        type="button"
        onClick={scrollToCraft}
        className="relative mt-9 inline-flex min-h-14 items-center justify-center gap-3 border border-legacyGold/65 bg-legacyGold px-6 py-4 text-sm font-bold uppercase tracking-[0.14em] text-black shadow-[0_0_36px_rgba(212,166,74,0.24)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#e4bd67] focus:outline-none focus:ring-2 focus:ring-legacyGold focus:ring-offset-2 focus:ring-offset-obsidian sm:px-8"
      >
        Continue to The Craft
        <ArrowDown size={18} strokeWidth={2.2} />
      </button>
    </div>
  );
}

function NicheInsight() {
  return (
    <aside className="relative mx-auto mt-9 max-w-4xl overflow-hidden border border-legacyGold/25 bg-[#110d0b]/75 p-5 text-left shadow-[0_24px_90px_rgba(0,0,0,0.34)] backdrop-blur-md sm:p-7">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-legacyGold/75 to-transparent" />
      <div className="absolute -right-20 -top-24 h-48 w-48 rounded-full bg-legacyGold/10 blur-3xl" />
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-legacyGold/45 bg-black/35 text-legacyGold shadow-[0_0_30px_rgba(212,166,74,0.16)]">
          <Hammer size={21} strokeWidth={1.9} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white sm:text-xl">The Strongest Starting Niche</h3>
          <p className="mt-3 text-sm leading-7 text-zinc-300 sm:text-base sm:leading-8">
            Based on what we’ve talked about, the clearest opportunity is home additions, bathrooms, extra
            rooms, man caves, remodel expansions, and custom spaces — helping homeowners turn the home they
            already have into the home they actually need.
          </p>
        </div>
      </div>
    </aside>
  );
}

function CraftCompletion() {
  return (
    <div className="question-card relative mt-10 overflow-hidden border border-legacyGold/25 bg-[#0d0c0b]/85 p-6 text-center shadow-[0_30px_130px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-10 lg:p-12">
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-legacyGold to-transparent" />
      <div className="absolute left-1/2 top-8 h-36 w-36 -translate-x-1/2 rounded-full bg-legacyGold/15 blur-3xl" />
      <div className="relative mx-auto flex h-16 w-16 items-center justify-center border border-legacyGold/50 bg-black/35 text-legacyGold shadow-[0_0_44px_rgba(212,166,74,0.22)]">
        <Check size={28} strokeWidth={2} />
      </div>
      <h3 className="relative mt-7 text-3xl font-semibold text-white sm:text-5xl">Craft Direction Captured</h3>
      <p className="relative mx-auto mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
        These answers will help shape the services, website structure, estimate workflow, project gallery, and
        brand positioning for Carreon Construction’s next chapter.
      </p>
      <button
        type="button"
        onClick={scrollToBusinessReality}
        className="relative mt-9 inline-flex min-h-14 items-center justify-center gap-3 border border-legacyGold/65 bg-legacyGold px-6 py-4 text-sm font-bold uppercase tracking-[0.14em] text-black shadow-[0_0_36px_rgba(212,166,74,0.24)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#e4bd67] focus:outline-none focus:ring-2 focus:ring-legacyGold focus:ring-offset-2 focus:ring-offset-obsidian sm:px-8"
      >
        Continue to Business Reality
        <ArrowDown size={18} strokeWidth={2.2} />
      </button>
    </div>
  );
}

function DiagnosticFocusCard() {
  return (
    <aside className="relative mx-auto mt-9 max-w-4xl overflow-hidden border border-ember/45 bg-[#100d0c]/80 p-5 text-left shadow-[0_24px_90px_rgba(0,0,0,0.36),0_0_55px_rgba(125,18,24,0.16)] backdrop-blur-md sm:p-7">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/90 to-legacyGold/60" />
      <div className="absolute -right-20 -top-24 h-48 w-48 rounded-full bg-ember/25 blur-3xl" />
      <div className="absolute -left-24 bottom-[-7rem] h-48 w-48 rounded-full bg-legacyGold/10 blur-3xl" />
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-ember/55 bg-black/35 text-legacyGold shadow-[0_0_30px_rgba(125,18,24,0.22)]">
          <DraftingCompass size={21} strokeWidth={1.9} />
        </div>
        <div>
          <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-ember sm:text-xs">
            Diagnostic Focus
          </p>
          <h3 className="text-lg font-semibold text-white sm:text-xl">What We’re Looking For</h3>
          <p className="mt-3 text-sm leading-7 text-zinc-300 sm:text-base sm:leading-8">
            We are not looking for mistakes. We are looking for friction — the places where the business side
            takes too long, creates stress, loses money, or keeps Kane from spending more time doing the work
            he enjoys.
          </p>
        </div>
      </div>
    </aside>
  );
}

function BusinessRealityCompletion() {
  return (
    <div className="question-card relative mt-10 overflow-hidden border border-legacyGold/25 bg-[#0d0c0b]/85 p-6 text-center shadow-[0_30px_130px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-10 lg:p-12">
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-legacyGold to-transparent" />
      <div className="absolute left-1/2 top-8 h-36 w-36 -translate-x-1/2 rounded-full bg-legacyGold/15 blur-3xl" />
      <div className="relative mx-auto flex h-16 w-16 items-center justify-center border border-legacyGold/50 bg-black/35 text-legacyGold shadow-[0_0_44px_rgba(212,166,74,0.22)]">
        <Check size={28} strokeWidth={2} />
      </div>
      <h3 className="relative mt-7 text-3xl font-semibold text-white sm:text-5xl">Business Bottlenecks Captured</h3>
      <p className="relative mx-auto mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
        These answers will help identify the tools, automations, AI support, estimate workflow, and monthly
        support structure that can make the company easier to run.
      </p>
      <button
        type="button"
        onClick={scrollToFutureVision}
        className="relative mt-9 inline-flex min-h-14 items-center justify-center gap-3 border border-legacyGold/65 bg-legacyGold px-6 py-4 text-sm font-bold uppercase tracking-[0.14em] text-black shadow-[0_0_36px_rgba(212,166,74,0.24)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#e4bd67] focus:outline-none focus:ring-2 focus:ring-legacyGold focus:ring-offset-2 focus:ring-offset-obsidian sm:px-8"
      >
        Continue to Future Vision
        <ArrowDown size={18} strokeWidth={2.2} />
      </button>
    </div>
  );
}

function IntroSection() {
  return (
    <section className="relative isolate flex min-h-screen items-center px-5 py-10 sm:px-8 lg:px-10">
      <BackgroundAtmosphere />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <p className="mb-5 animate-rise text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-legacyGold/90 sm:text-xs">
          Private Legacy Intake
        </p>

        <LogoMark />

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
  );
}

function LegacySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(() => legacyQuestions.map(() => ""));
  const [isComplete, setIsComplete] = useState(false);
  const activeQuestion = legacyQuestions[currentIndex];

  function updateAnswer(value) {
    setAnswers((currentAnswers) =>
      currentAnswers.map((currentAnswer, index) => (index === currentIndex ? value : currentAnswer)),
    );
  }

  function goBack() {
    setCurrentIndex((index) => Math.max(0, index - 1));
  }

  function goNext() {
    if (currentIndex === legacyQuestions.length - 1) {
      setIsComplete(true);
      return;
    }

    setCurrentIndex((index) => Math.min(legacyQuestions.length - 1, index + 1));
  }

  return (
    <section
      id="legacy-section"
      className="relative isolate flex min-h-screen items-center border-t border-white/10 bg-[#0b0a0a] px-5 py-20 sm:px-8 lg:px-10"
    >
      <BackgroundAtmosphere />
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-legacyGold/85 sm:text-xs">
            Section 2: The Legacy
          </p>
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            The Legacy Behind the Name
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
            Before we build a system for where Carreon Construction is going, we need to understand what made
            it worth carrying forward.
          </p>
        </div>

        <div className="mx-auto mt-9 max-w-4xl border-l border-legacyGold/35 bg-white/[0.035] px-5 py-5 text-left shadow-[0_20px_90px_rgba(0,0,0,0.28)] backdrop-blur-md sm:px-7 sm:py-6">
          <p className="text-sm leading-7 text-zinc-300 sm:text-base sm:leading-8">
            Every strong company has more than services. It has a story, a standard, and a reason people trust
            it. This section is about the foundation Kane inherited — the work, sacrifice, reputation, and
            pride behind the Carreon name.
          </p>
        </div>

        {isComplete ? (
          <LegacyCompletion />
        ) : (
          <QuestionCard
            activeQuestion={activeQuestion}
            answer={answers[currentIndex]}
            currentIndex={currentIndex}
            total={legacyQuestions.length}
            progressLabel="Legacy"
            finalButtonLabel="Complete Legacy Section"
            answerLabel="Legacy answer"
            onAnswerChange={updateAnswer}
            onBack={goBack}
            onNext={goNext}
          />
        )}
      </div>
    </section>
  );
}

function CraftSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(() => craftQuestions.map(() => ""));
  const [isComplete, setIsComplete] = useState(false);
  const activeQuestion = craftQuestions[currentIndex];

  function updateAnswer(value) {
    setAnswers((currentAnswers) =>
      currentAnswers.map((currentAnswer, index) => (index === currentIndex ? value : currentAnswer)),
    );
  }

  function goBack() {
    setCurrentIndex((index) => Math.max(0, index - 1));
  }

  function goNext() {
    if (currentIndex === craftQuestions.length - 1) {
      setIsComplete(true);
      return;
    }

    setCurrentIndex((index) => Math.min(craftQuestions.length - 1, index + 1));
  }

  return (
    <section
      id="craft-section"
      className="relative isolate flex min-h-screen items-center border-t border-white/10 bg-[#0a0908] px-5 py-20 sm:px-8 lg:px-10"
    >
      <BackgroundAtmosphere />
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-legacyGold/85 sm:text-xs">
            Section 3: The Craft
          </p>
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            The Craft That Built the Reputation
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
            Now we define the work Carreon Construction should be known for — the projects that carry the most
            pride, profit, and potential.
          </p>
        </div>

        <div className="mx-auto mt-9 max-w-4xl border-l border-legacyGold/35 bg-white/[0.035] px-5 py-5 text-left shadow-[0_20px_90px_rgba(0,0,0,0.28)] backdrop-blur-md sm:px-7 sm:py-6">
          <p className="text-sm leading-7 text-zinc-300 sm:text-base sm:leading-8">
            Strong companies are built around the work they do best. This section is about separating what
            Carreon Construction can do from what it should become known for.
          </p>
        </div>

        <NicheInsight />

        {isComplete ? (
          <CraftCompletion />
        ) : (
          <QuestionCard
            activeQuestion={activeQuestion}
            answer={answers[currentIndex]}
            currentIndex={currentIndex}
            total={craftQuestions.length}
            progressLabel="Craft"
            finalButtonLabel="Complete Craft Section"
            answerLabel="Craft answer"
            onAnswerChange={updateAnswer}
            onBack={goBack}
            onNext={goNext}
          />
        )}
      </div>
    </section>
  );
}

function BusinessRealitySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(() => businessRealityQuestions.map(() => ""));
  const [isComplete, setIsComplete] = useState(false);
  const activeQuestion = businessRealityQuestions[currentIndex];

  function updateAnswer(value) {
    setAnswers((currentAnswers) =>
      currentAnswers.map((currentAnswer, index) => (index === currentIndex ? value : currentAnswer)),
    );
  }

  function goBack() {
    setCurrentIndex((index) => Math.max(0, index - 1));
  }

  function goNext() {
    if (currentIndex === businessRealityQuestions.length - 1) {
      setIsComplete(true);
      return;
    }

    setCurrentIndex((index) => Math.min(businessRealityQuestions.length - 1, index + 1));
  }

  return (
    <section
      id="business-reality-section"
      className="relative isolate flex min-h-screen items-center border-t border-white/10 bg-[#090808] px-5 py-20 sm:px-8 lg:px-10"
    >
      <BackgroundAtmosphere />
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-legacyGold/85 sm:text-xs">
            Section 4: Business Reality
          </p>
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            The Business Side That Slows the Craft
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
            The goal is not to change how Kane builds. The goal is to remove the weight around the work.
          </p>
        </div>

        <div className="mx-auto mt-9 max-w-4xl border-l border-legacyGold/35 bg-white/[0.035] px-5 py-5 text-left shadow-[0_20px_90px_rgba(0,0,0,0.28)] backdrop-blur-md sm:px-7 sm:py-6">
          <p className="text-sm leading-7 text-zinc-300 sm:text-base sm:leading-8">
            Every skilled builder has a side of the business that pulls time and energy away from the craft.
            Estimates, calls, photos, follow-ups, bookkeeping, scheduling, and lead tracking can quietly
            become the bottleneck. This section identifies what needs a better system.
          </p>
        </div>

        <DiagnosticFocusCard />

        {isComplete ? (
          <BusinessRealityCompletion />
        ) : (
          <QuestionCard
            activeQuestion={activeQuestion}
            answer={answers[currentIndex]}
            currentIndex={currentIndex}
            total={businessRealityQuestions.length}
            progressLabel="Business Reality"
            finalButtonLabel="Complete Business Reality"
            answerLabel="Business reality answer"
            onAnswerChange={updateAnswer}
            onBack={goBack}
            onNext={goNext}
          />
        )}
      </div>
    </section>
  );
}

function FutureVisionPlaceholder() {
  return (
    <section
      id="future-vision-section"
      className="relative isolate flex min-h-screen items-center border-t border-white/10 bg-[#080707] px-5 py-20 sm:px-8 lg:px-10"
    >
      <BackgroundAtmosphere />
      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        <p className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-legacyGold/85 sm:text-xs">
          Intake Preview
        </p>
        <h2 className="text-3xl font-semibold text-white sm:text-5xl">Section 5: Future Vision</h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
          Next, we’ll define what a successful Carreon Construction looks like financially, personally,
          operationally, and emotionally.
        </p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-obsidian text-white">
      <IntroSection />
      <LegacySection />
      <CraftSection />
      <BusinessRealitySection />
      <FutureVisionPlaceholder />
    </main>
  );
}
