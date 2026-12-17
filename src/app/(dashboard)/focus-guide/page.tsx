import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Brain,
  Check,
  CheckCircle2,
  Clock3,
  Coffee,
  Eye,
  Focus,
  Headphones,
  Lightbulb,
  ListChecks,
  MoonStar,
  Play,
  Smartphone,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
  Waves,
  Zap,
} from "lucide-react";

const signs = [
  "You check your phone without consciously deciding to.",
  "You switch between apps while you are studying.",
  "Reading feels hard to finish without interruptions.",
  "Short videos keep pushing study time later.",
  "You feel restless when your phone is out of reach.",
  "You spend more time getting ready than getting started.",
];

const sessionSteps = [
  ["01", "Choose a subject", "Pick what deserves your attention."],
  ["02", "Choose one task", "Make the next step small and clear."],
  ["03", "Set your duration", "Choose a focus block that feels doable."],
  ["04", "Start the session", "Put distractions out of reach."],
  ["05", "Stay with the task", "Return gently if your attention wanders."],
  ["06", "Take a real break", "Stretch, hydrate, and reset."],
  ["07", "Review your session", "Notice time spent and distractions."],
];

const techniques = [
  {
    name: "Pomodoro",
    focus: "25 min",
    rest: "5 min",
    cycles: 4,
    detail: "A friendly place to begin, or a good fit for smaller tasks.",
    icon: Timer,
    tone: "blue",
  },
  {
    name: "45 / 5",
    focus: "45 min",
    rest: "5 min",
    cycles: 3,
    detail: "A balanced block for revision, reading, and steady momentum.",
    icon: Waves,
    tone: "primary",
    recommended: true,
  },
  {
    name: "50 / 10",
    focus: "50 min",
    rest: "10 min",
    cycles: 3,
    detail: "Room for deeper reading, problem sets, or longer assignments.",
    icon: Brain,
    tone: "green",
  },
];

const helpMap = [
  ["I lose focus easily", "Focus sessions", Target],
  ["I’m not sure how much I study", "Study time tracking", Clock3],
  ["I keep getting distracted", "Distraction tracking", Eye],
  ["My phone takes too much time", "Digital habits analysis", Smartphone],
  ["I need a plan for my time", "Study planner", ListChecks],
  ["I want to see my progress", "Weekly reports", TrendingUp],
] as const;

function SectionLabel({ children, number }: { children: string; number: string }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">
      <span className="grid size-8 place-items-center rounded-full border border-border bg-surface text-[11px] tracking-normal text-text-secondary">
        {number}
      </span>
      <span>{children}</span>
    </div>
  );
}

function FocusIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[570px]" aria-label="Illustration of a student studying while their phone rests away from the desk" role="img">
      <div className="absolute left-[12%] top-[12%] size-64 rounded-full bg-soft-blue/70 blur-3xl" />
      <div className="absolute right-[10%] top-[10%] size-52 rounded-full bg-primary/10 blur-3xl" />
      <svg viewBox="0 0 580 480" className="relative z-10 h-auto w-full overflow-visible" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="292" cy="425" rx="226" ry="22" fill="currentColor" className="text-soft-blue" />
        <circle cx="424" cy="115" r="48" fill="currentColor" className="text-surface" />
        <circle cx="424" cy="115" r="47" stroke="currentColor" className="text-border" strokeDasharray="3 6" />
        <path d="M424 82v33l22 13" stroke="currentColor" className="text-primary" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M114 133c14-26 46-34 69-17 13 10 18 27 14 43-4 16-18 24-29 35-8 8-11 18-11 30h-49c1-22-8-34-20-48-13-15-14-29-5-43 7-11 18-17 31-17Z" fill="currentColor" className="text-surface" />
        <path d="M114 133c14-26 46-34 69-17 13 10 18 27 14 43-4 16-18 24-29 35-8 8-11 18-11 30h-49c1-22-8-34-20-48-13-15-14-29-5-43 7-11 18-17 31-17Z" stroke="currentColor" className="text-primary" strokeWidth="3" />
        <path d="M111 246h48m-43 14h37m-30 14h23" stroke="currentColor" className="text-primary" strokeWidth="4" strokeLinecap="round" />
        <path d="M100 130c10-16 26-19 38-15m39 0c8 6 12 15 12 24m-85 28c8 8 14 17 17 27" stroke="currentColor" className="text-primary-light" strokeWidth="3" strokeLinecap="round" />
        <path d="M370 168c32 9 49 37 49 73v54h-67v-55c0-27 4-54 18-72Z" fill="currentColor" className="text-soft-blue" />
        <path d="M359 292h94v17h-94z" fill="currentColor" className="text-primary-dark" />
        <path d="M195 326h282l36 44H163l32-44Z" fill="currentColor" className="text-primary" />
        <path d="M208 370h251l-18 18H225l-17-18Z" fill="currentColor" className="text-primary-dark" />
        <path d="m254 318 39-71c5-9 17-12 26-7l59 34-15 85H245l9-41Z" fill="currentColor" className="text-surface" />
        <path d="m254 318 39-71c5-9 17-12 26-7l59 34-15 85H245l9-41Z" stroke="currentColor" className="text-border" strokeWidth="3" />
        <path d="m279 294 16-30m4 43 24-44m-7 65 23-41" stroke="currentColor" className="text-primary-light" strokeWidth="4" strokeLinecap="round" />
        <path d="M350 192c-16-27-10-57 14-73 23-15 52-9 66 12 14 21 6 48-6 66l-11 18-49-7-14-16Z" fill="currentColor" className="text-primary-dark" />
        <path d="M349 190c-16-26-8-56 15-71 20-13 44-10 59 8-11 2-21 8-27 18-8 13-7 29 1 40l-12 17-26-1-10-11Z" fill="currentColor" className="text-primary" />
        <path d="M366 207c14 11 31 15 48 13l20 28-49 34-28-37 9-38Z" fill="currentColor" className="text-soft-blue" />
        <path d="M407 218c13 2 24-1 31-10 8-10 8-22 1-30-8-9-20-10-31-5" stroke="currentColor" className="text-primary-dark" strokeWidth="3" strokeLinecap="round" />
        <path d="m383 244 42 37-14 43-71-35 43-45Z" fill="currentColor" className="text-primary" />
        <path d="M402 319h45l6 8h-68l17-8Z" fill="currentColor" className="text-primary-dark" />
        <path d="M380 326h78v8h-78z" fill="currentColor" className="text-primary-dark" />
        <path d="M364 179c4 1 7 4 8 8m19 13c6 2 11 1 16-2" stroke="currentColor" className="text-primary-dark" strokeWidth="3" strokeLinecap="round" />
        <path d="M453 166c20 5 37 19 45 37m-34-73c16 1 31 7 43 18" stroke="currentColor" className="text-primary-light" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 8" />
        <rect x="84" y="329" width="62" height="32" rx="9" transform="rotate(-13 84 329)" fill="currentColor" className="text-surface" />
        <rect x="84.8" y="329.6" width="60.4" height="30.4" rx="8.2" transform="rotate(-13 84.8 329.6)" stroke="currentColor" className="text-border" strokeWidth="1.6" />
        <path d="m102 342 25-6m-22 13 16-4" stroke="currentColor" className="text-primary-light" strokeWidth="3" strokeLinecap="round" />
        <path d="M195 106c-5-12-1-23 10-28m26-3 11-10m155 18 7-15m-273 78-15-6" stroke="currentColor" className="text-primary" strokeWidth="3" strokeLinecap="round" />
        <circle cx="232" cy="77" r="5" fill="currentColor" className="text-primary-light" />
        <circle cx="394" cy="60" r="5" fill="currentColor" className="text-primary-light" />
        <path d="m468 90 4-10 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="currentColor" className="text-primary-light" />
        <path d="M142 295h56" stroke="currentColor" className="text-border" strokeWidth="3" strokeLinecap="round" />
        <path d="M216 295h10" stroke="currentColor" className="text-primary" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div className="sg-float motion-reduce:[animation:none] absolute bottom-[23%] left-[8%] z-20 flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 shadow-[var(--sg-card-shadow)]">
        <span className="grid size-10 place-items-center rounded-xl bg-soft-blue text-primary"><Smartphone size={18} /></span>
        <span><span className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">Distractions</span><span className="text-sm font-semibold text-text-main">Out of reach</span></span>
        <CheckCircle2 size={18} className="ml-2 text-success" />
      </div>
      <div className="sg-float-reverse motion-reduce:[animation:none] absolute right-[7%] top-[43%] z-20 flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 shadow-[var(--sg-card-shadow)]">
        <span className="grid size-10 place-items-center rounded-xl bg-soft-blue text-primary"><Target size={19} /></span>
        <span><span className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">One clear goal</span><span className="text-sm font-semibold text-text-main">Chapter 04</span></span>
      </div>
    </div>
  );
}

function TimerRing({ progress = 78 }: { progress?: number }) {
  const circumference = 2 * Math.PI * 42;
  return (
    <svg viewBox="0 0 100 100" className="size-16 -rotate-90" aria-hidden="true">
      <circle cx="50" cy="50" r="42" stroke="currentColor" className="text-soft-blue" strokeWidth="8" fill="none" />
      <circle cx="50" cy="50" r="42" stroke="currentColor" className="text-primary" strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - progress / 100)} />
    </svg>
  );
}

function ResearchVisual() {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-border bg-surface p-6 sm:p-8">
      <div className="absolute -right-20 -top-24 size-64 rounded-full bg-soft-blue blur-3xl" />
      <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-sm">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-soft-blue px-3 py-1.5 text-xs font-bold text-primary"><Sparkles size={14} /> Research snapshot</div>
          <h3 className="text-xl font-bold tracking-tight text-text-main sm:text-2xl">More switching means more to keep track of.</h3>
          <p className="mt-3 text-sm leading-6 text-text-secondary">In a classroom experiment, students who multitasked on laptops recalled less lecture content. This is evidence about divided attention in that setting—not a diagnosis, or proof that every screen use harms learning.</p>
          <a href="https://doi.org/10.1016/j.compedu.2012.10.003" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">Sana, Weston &amp; Cepeda · 2013 <ArrowUpRight size={13} /></a>
        </div>
        <div className="relative min-w-0 flex-1 rounded-2xl bg-surface-secondary p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3 text-xs font-semibold text-text-secondary"><span>Lecture recall in a simulated class</span><span className="rounded-full border border-border bg-surface px-2.5 py-1 text-[10px] text-text-muted">Relative comparison</span></div>
          <div className="space-y-5">
            {[{ title: "On-task notes", width: "86%", val: "Higher" }, { title: "Multitasking", width: "57%", val: "Lower" }].map((bar) => (
              <div key={bar.title}>
                <div className="mb-2 flex items-center justify-between text-xs"><span className="font-semibold text-text-main">{bar.title}</span><span className="text-text-muted">{bar.val}</span></div>
                <div className="h-3 overflow-hidden rounded-full bg-soft-blue"><div className="h-full rounded-full bg-linear-to-r from-primary-action-start to-primary-action-end" style={{ width: bar.width }} /></div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-start gap-2 border-t border-border pt-4 text-[11px] leading-5 text-text-muted"><Lightbulb size={15} className="mt-0.5 shrink-0 text-warning" />The bar lengths are illustrative, not an effect-size chart. The paper reports lower note quality and quiz performance under multitasking.</div>
        </div>
      </div>
    </div>
  );
}

export default function FocusGuidePage() {
  return (
    <div className="min-h-screen overflow-hidden bg-background text-text-main">
      <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-8 sm:px-8 lg:px-12 lg:pt-10">
        <header className="mb-9 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-text-secondary"><span className="size-2 rounded-full bg-primary" />StudyGate <span className="text-text-muted">/</span> Focus Guide</div>
          <a href="#science" className="hidden items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-secondary transition hover:border-primary hover:text-primary sm:inline-flex">Explore the guide <ArrowDown size={14} /></a>
        </header>

        <section className="relative grid min-h-[540px] items-center gap-8 overflow-hidden rounded-[32px] border border-border bg-surface px-6 py-10 shadow-[var(--sg-card-shadow)] sm:px-10 lg:grid-cols-[1.04fr_0.96fr] lg:px-14 lg:py-8">
          <div className="absolute inset-y-0 left-0 w-1.5 bg-linear-to-b from-primary-action-start via-primary to-primary-light" />
          <div className="sg-hero-enter motion-reduce:[animation:none] relative z-10 max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface-secondary px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.17em] text-primary sm:text-xs"><Sparkles size={14} /> Digital wellness &amp; study guide</div>
            <h1 className="max-w-[650px] text-[clamp(2.8rem,6.5vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.065em] text-text-main">Your attention is your <span className="relative inline-block text-primary">superpower<span className="absolute -bottom-1 left-0 h-2 w-full -rotate-2 rounded-full bg-primary/15" /></span>.</h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">Understand how digital distractions can shape your study habits, then find simple ways to make room for deeper focus—one session at a time.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#science" className="sg-button inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-primary-action-start to-primary-action-end px-5 py-3.5 text-sm font-semibold text-on-primary shadow-lg shadow-primary/15">Explore the guide <ArrowRight size={16} /></a>
              <Link href="/focus-sessions" className="sg-button inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3.5 text-sm font-semibold text-text-main hover:border-primary"><Play size={15} className="fill-current" /> Start a focus session</Link>
            </div>
            <div className="mt-9 flex items-center gap-4 text-xs text-text-muted"><div className="flex -space-x-2"><span className="grid size-8 place-items-center rounded-full border-2 border-surface bg-soft-blue text-primary"><Brain size={15} /></span><span className="grid size-8 place-items-center rounded-full border-2 border-surface bg-surface-secondary text-primary"><Timer size={15} /></span><span className="grid size-8 place-items-center rounded-full border-2 border-surface bg-soft-blue text-primary"><Check size={15} /></span></div><span>Understand your habits. Build a rhythm that works for you.</span></div>
          </div>
          <div className="sg-hero-enter sg-hero-enter-delay-2 motion-reduce:[animation:none] relative"><FocusIllustration /></div>
          <div className="absolute bottom-0 right-0 h-1/2 w-1/3 rounded-tl-full bg-soft-blue/40 blur-3xl" />
        </section>

        <section id="science" className="scroll-mt-8 pt-24">
          <SectionLabel number="01">Understand your attention</SectionLabel>
          <div className="mb-8 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div><h2 className="max-w-xl text-3xl font-bold tracking-[-0.045em] sm:text-4xl">“Brain rot” is a phrase.<br /><span className="text-primary">Not a medical diagnosis.</span></h2></div>
            <p className="max-w-2xl text-sm leading-7 text-text-secondary sm:text-base">It is an informal expression for a perceived dip in mental sharpness or intellectual engagement, often discussed alongside heavy consumption of highly stimulating online content. Research looks at specific behaviors and outcomes—not a condition called “brain rot.”</p>
          </div>
          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["Reduced attention", "It can feel harder to stay with work that asks for sustained effort.", Eye, "bg-soft-blue text-primary"],
              ["Novelty on repeat", "Fast feeds keep presenting a new clip, sound, or topic to notice.", Zap, "bg-soft-blue text-primary"],
              ["Studying feels slower", "A textbook may feel less immediately rewarding than a changing feed.", Brain, "bg-soft-blue text-primary"],
              ["Time gets displaced", "Scrolling can crowd out study, sleep, or the activities you meant to do.", Clock3, "bg-soft-blue text-primary"],
            ].map(([title, body, Icon, color]) => {
              const IconComponent = Icon as typeof Eye;
              return <article key={title as string} className="sg-card rounded-2xl border border-border bg-surface p-5 sm:p-6"><span className={`grid size-11 place-items-center rounded-xl ${color}`}><IconComponent size={20} /></span><h3 className="mt-5 text-base font-bold text-text-main">{title as string}</h3><p className="mt-2 text-sm leading-6 text-text-secondary">{body as string}</p></article>;
            })}
          </div>

          <ResearchVisual />

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4"><div><div className="text-xs font-bold uppercase tracking-wider text-primary">Short-form video &amp; attention</div><h3 className="mt-2 text-2xl font-bold tracking-tight text-text-main">48 participants</h3></div><span className="grid size-11 place-items-center rounded-xl bg-soft-blue text-primary"><Brain size={21} /></span></div>
              <p className="mt-3 text-sm leading-6 text-text-secondary">A small 2024 EEG study found a correlation between self-reported short-video addiction tendency and an executive-control brain signal during an attention task. Correlation alone cannot show cause and effect.</p>
              <a href="https://pubmed.ncbi.nlm.nih.gov/38993329/" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">Yan et al. · Frontiers in Human Neuroscience · 2024 <ArrowUpRight size={13} /></a>
            </article>
            <article className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4"><div><div className="text-xs font-bold uppercase tracking-wider text-primary">Devices &amp; sleep</div><h3 className="mt-2 text-2xl font-bold tracking-tight text-text-main">125,198 children</h3></div><span className="grid size-11 place-items-center rounded-xl bg-soft-blue text-primary"><MoonStar size={21} /></span></div>
              <p className="mt-3 text-sm leading-6 text-text-secondary">A meta-analysis found bedtime device use was associated with poorer sleep outcomes in children and teens. The included studies were non-randomized, so the results show association, not proof of causation.</p>
              <a href="https://jamanetwork.com/journals/jamapediatrics/fullarticle/2571467" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">Carter et al. · JAMA Pediatrics · 2016 <ArrowUpRight size={13} /></a>
            </article>
          </div>
          <p className="mt-4 text-xs leading-5 text-text-muted">These studies examine different behaviors, people, and outcomes. They do not establish a universal “attention span” number or diagnose a person based on their screen use.</p>
        </section>

        <section className="pt-24">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <SectionLabel number="02">Notice your patterns</SectionLabel>
              <h2 className="max-w-lg text-3xl font-bold tracking-[-0.045em] sm:text-4xl">A quick check-in, <span className="text-primary">without judgment.</span></h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-text-secondary">These are everyday signals, not a test or a diagnosis. Select anything that feels familiar lately. You can change your answers any time.</p>
              <div className="mt-7 rounded-2xl border border-primary/15 bg-soft-blue/50 p-5"><div className="flex gap-3"><span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-surface text-primary"><Lightbulb size={18} /></span><p className="text-sm leading-6 text-text-secondary">A small awareness check can help you choose one useful next step. You don’t have to fix every habit today.</p></div></div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {signs.map((sign, index) => <label key={sign} className="group flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-surface p-4 transition hover:border-primary/50 hover:bg-surface-secondary has-[:checked]:border-primary has-[:checked]:bg-soft-blue/60"><input type="checkbox" className="peer sr-only" /><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border border-border bg-surface text-transparent transition peer-checked:border-primary peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2"><Check size={13} strokeWidth={3} /></span><span className="text-sm leading-6 text-text-secondary group-has-[:checked]:text-text-main">{sign}</span><span className="ml-auto text-[10px] font-bold text-text-muted">0{index + 1}</span></label>)}
            </div>
          </div>
        </section>

        <section className="pt-24">
          <div className="mb-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div><SectionLabel number="03">Make focus a practice</SectionLabel><h2 className="max-w-2xl text-3xl font-bold tracking-[-0.045em] sm:text-4xl">One task. One block of time.<br /><span className="text-primary">A little less noise.</span></h2><p className="mt-4 max-w-xl text-sm leading-7 text-text-secondary">A focus session is a dedicated period of study where you work toward one clear goal while reducing interruptions. It gives your effort a beginning, a boundary, and a moment to review.</p></div>
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4"><span className="grid size-12 place-items-center rounded-xl bg-soft-blue text-primary"><Timer size={22} /></span><div><div className="text-xs text-text-muted">A good session starts with</div><div className="mt-1 text-sm font-bold text-text-main">one doable next step</div></div></div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[[Timer, "Focus timer", "See the time you actually spend studying."], [Target, "One clear goal", "Choose a task before the clock starts."], [Coffee, "Intentional breaks", "Give your mind space to reset between blocks."]].map(([Icon, title, body]) => { const I = Icon as typeof Timer; return <article key={title as string} className="flex gap-4 rounded-2xl border border-border bg-surface p-5"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-soft-blue text-primary"><I size={20} /></span><div><h3 className="font-bold text-text-main">{title as string}</h3><p className="mt-1.5 text-sm leading-6 text-text-secondary">{body as string}</p></div></article>; })}
          </div>

          <div className="mt-8 overflow-hidden rounded-[28px] border border-border bg-surface p-5 sm:p-8">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><div className="text-xs font-bold uppercase tracking-wider text-primary">Inside StudyGate</div><h3 className="mt-2 text-2xl font-bold tracking-tight text-text-main">From intention to reflection</h3></div><span className="rounded-full bg-surface-secondary px-3 py-1.5 text-xs font-medium text-text-muted">A simple session flow</span></div>
            <ol className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
              {sessionSteps.map(([number, title, detail], index) => <li key={number} className="relative flex gap-4 border-l border-border pb-7 pl-5 last:border-transparent sm:min-h-[118px] lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pt-6"><span className="absolute -left-[15px] top-0 grid size-[29px] place-items-center rounded-full border border-border bg-surface text-[10px] font-bold text-primary lg:-top-[15px] lg:left-0">{number}</span><div className="lg:pt-2"><h4 className="text-sm font-bold text-text-main">{title}</h4><p className="mt-1.5 max-w-[220px] text-xs leading-5 text-text-secondary">{detail}</p></div>{index < sessionSteps.length - 1 && <ArrowRight size={14} className="absolute bottom-8 right-5 hidden text-text-muted lg:block" />}</li>)}
            </ol>
          </div>
        </section>

        <section className="pt-24">
          <SectionLabel number="04">Choose your rhythm</SectionLabel>
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><h2 className="text-3xl font-bold tracking-[-0.045em] sm:text-4xl">Different tasks.<br className="sm:hidden" /> Different focus blocks.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-text-secondary">Try a starting point, then adjust to the subject, your energy, and how the session feels. No interval is best for everyone.</p></div><div className="inline-flex items-center gap-2 self-start rounded-full border border-success/20 bg-success/10 px-3.5 py-2 text-xs font-semibold text-success md:self-auto"><CheckCircle2 size={15} />Your routine can be flexible</div></div>
          <div className="grid gap-4 lg:grid-cols-3">
            {techniques.map(({ name, focus, rest, cycles, detail, icon: Icon, tone, recommended }) => <article key={name} className={`sg-card relative overflow-hidden rounded-[24px] border bg-surface p-5 sm:p-6 ${recommended ? "border-primary shadow-[var(--sg-card-shadow)]" : "border-border"}`}>
              {recommended && <div className="absolute z-30 right-0 top-0 rounded-bl-2xl bg-primary px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-on-primary">A balanced option</div>}
              <div className="flex items-start justify-between"><span className={`grid size-12 place-items-center rounded-2xl ${tone === "green" ? "bg-success/10 text-success" : "bg-soft-blue text-primary"}`}><Icon size={22} /></span><TimerRing progress={cycles === 4 ? 64 : cycles === 3 ? 76 : 70} /></div>
              <div className="mt-5"><h3 className="text-xl font-bold text-text-main">{name}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-text-secondary">{detail}</p></div>
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-surface-secondary p-3"><span className="flex-1"><span className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">Focus</span><span className="mt-1 block text-lg font-bold text-text-main">{focus}</span></span><span className="text-text-muted">·</span><span className="flex-1"><span className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">Break</span><span className="mt-1 block text-lg font-bold text-text-main">{rest}</span></span><span className="flex-1 text-right"><span className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">Repeat</span><span className="mt-1 block text-lg font-bold text-text-main">× {cycles}</span></span></div>
            </article>)}
          </div>
          <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-text-muted"><span className="mt-0.5 text-primary">↳</span>After four Pomodoro cycles, the classic approach suggests a longer break (about 15–30 minutes). Try the version that supports your work and wellbeing.</p>
        </section>

        <section className="pt-24">
          <SectionLabel number="05">Make the next session easier</SectionLabel>
          <div className="grid gap-7 lg:grid-cols-[0.7fr_1.3fr]">
            <div><h2 className="text-3xl font-bold tracking-[-0.045em] sm:text-4xl">Small choices.<br /><span className="text-primary">Better conditions.</span></h2><p className="mt-4 max-w-sm text-sm leading-7 text-text-secondary">You don’t need perfect willpower. Shape your environment so the next useful action is easy to take.</p><div className="mt-7 hidden rounded-2xl border border-border bg-surface p-5 lg:block"><div className="mb-4 flex items-center gap-2 text-sm font-bold text-text-main"><Headphones size={17} className="text-primary" />A simple reset</div><div className="flex items-center gap-2"><span className="h-2 flex-1 rounded-full bg-primary"/><span className="h-2 flex-1 rounded-full bg-primary/60"/><span className="h-2 flex-1 rounded-full bg-primary/25"/><span className="h-2 flex-1 rounded-full bg-soft-blue"/></div><div className="mt-3 flex justify-between text-[10px] text-text-muted"><span>Set your space</span><span>Start small</span><span>Take a break</span><span>Review</span></div></div></div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[[Target, "Set a clear goal", "Write down exactly what you want to finish before you begin."], [Smartphone, "Put your phone away", "Keep it out of reach or switch on Do Not Disturb."], [Focus, "Do one thing at a time", "Close unrelated tabs and return to one task when you drift."], [Coffee, "Use breaks to reset", "Stretch, get water, or take a short walk instead of opening a feed."], [TrendingUp, "Build a steady rhythm", "A repeatable routine is more useful than an occasional marathon."]].map(([Icon, title, body], index) => { const I = Icon as typeof Target; return <article key={title as string} className={`flex gap-4 rounded-2xl border border-border bg-surface p-5 ${index === 4 ? "sm:col-span-2" : ""}`}><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-soft-blue text-primary"><I size={18} /></span><div><h3 className="text-sm font-bold text-text-main">{title as string}</h3><p className="mt-1.5 text-sm leading-6 text-text-secondary">{body as string}</p></div></article>; })}
            </div>
          </div>
        </section>

        <section className="pt-24">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><SectionLabel number="06">Turn insight into action</SectionLabel><h2 className="max-w-2xl text-3xl font-bold tracking-[-0.045em] sm:text-4xl">Make your focus habits visible.</h2></div><p className="max-w-md text-sm leading-6 text-text-secondary">StudyGate brings your study routine into one place, so you can notice patterns and make thoughtful adjustments.</p></div>
          <div className="overflow-hidden rounded-[28px] border border-border bg-surface">
            <div className="hidden grid-cols-[1fr_1fr] gap-6 border-b border-border bg-surface-secondary px-6 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted sm:grid"><span>What gets in the way</span><span>How StudyGate can help</span></div>
            <div className="divide-y divide-border">
              {helpMap.map(([challenge, feature, Icon]) => <div key={challenge} className="grid gap-3 px-5 py-4 transition hover:bg-surface-secondary/60 sm:grid-cols-[1fr_1fr] sm:items-center sm:gap-6 sm:px-6"><div className="flex items-center gap-3 text-sm text-text-secondary"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-soft-blue text-primary"><ArrowRight size={13} /></span>{challenge}</div><div className="flex items-center gap-3 pl-10 text-sm font-semibold text-text-main sm:pl-0"><span className="grid size-9 place-items-center rounded-xl bg-soft-blue text-primary"><Icon size={17} /></span>{feature}<ArrowUpRight size={14} className="ml-auto text-text-muted" /></div></div>)}
            </div>
          </div>
        </section>

        <section className="pt-20">
          <div className="relative overflow-hidden rounded-[32px] bg-linear-to-br from-primary-action-start to-primary-action-end px-6 py-10 text-on-primary sm:px-10 sm:py-14 lg:px-14">
            <div className="absolute -right-16 -top-24 size-72 rounded-full border border-white/10" /><div className="absolute -right-2 -top-10 size-44 rounded-full border border-white/10" /><div className="absolute bottom-[-90px] right-[35%] size-56 rounded-full bg-white/5 blur-2xl" />
            <div className="relative z-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-center"><div><div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.17em]"><Sparkles size={13} />One session at a time</div><h2 className="max-w-2xl text-3xl font-bold tracking-[-0.045em] sm:text-5xl">Ready to take control of your focus?</h2><p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">Start with one session. One task. One small step toward study habits that feel like yours.</p></div><Link href="/focus-sessions" className="sg-button inline-flex w-fit items-center gap-2 rounded-xl bg-surface px-5 py-3.5 text-sm font-bold text-primary-dark shadow-lg">Start a focus session <ArrowRight size={16} /></Link></div>
            <div className="relative z-10 mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs text-white/70"><span className="inline-flex items-center gap-2"><CheckCircle2 size={14} />A goal you can name</span><span className="inline-flex items-center gap-2"><CheckCircle2 size={14} />A pace that fits you</span><span className="inline-flex items-center gap-2"><CheckCircle2 size={14} />Room to reset</span></div>
          </div>
        </section>

        <footer className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between"><span>Focus Guide · StudyGate</span><a href="#science" className="inline-flex items-center gap-1.5 font-medium hover:text-primary">Back to the research <ArrowUpRight size={13} /></a></footer>
      </div>
    </div>
  );
}
