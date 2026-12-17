import Link from "next/link";
import Reveal from "@/components/Reveal";

const features = [
  {
    icon: "▤",
    title: "Your Study Space",
    description:
      "Keep all your subjects, chapters, notes, and learning materials organized in one place.",
    tag: "STAY ORGANIZED",
  },
  {
    icon: "✦",
    title: "AI Study Assistant",
    description:
      "Turn your materials into smart summaries, quizzes, explanations, and personalized answers.",
    tag: "LEARN SMARTER",
  },
  {
    icon: "◷",
    title: "Smart Study Planner",
    description:
      "Build a realistic study plan based on your exams, subjects, and available daily hours.",
    tag: "PLAN AHEAD",
  },
  {
    icon: "◎",
    title: "Focus & Digital Habits",
    description:
      "Understand your study sessions, track distractions, and improve your digital habits.",
    tag: "STAY FOCUSED",
  },
  {
    icon: "▥",
    title: "Track Your Progress",
    description:
      "Follow your subject progress, grades, and achievements as you move toward your goals.",
    tag: "SEE YOUR GROWTH",
  },
  {
    icon: "▧",
    title: "Your Learning Materials",
    description:
      "Upload and access your PDFs, documents, presentations, and saved study resources.",
    tag: "ALL IN ONE PLACE",
  },
];

const problems = [
  {
    icon: "▤",
    title: "Scattered materials",
    description: "Everything you need, organized in one learning space.",
  },
  {
    icon: "◷",
    title: "Unplanned studying",
    description: "A clear plan that helps you use your time wisely.",
  },
  {
    icon: "✦",
    title: "Difficult concepts",
    description:
      "AI-powered explanations and quizzes to support your learning.",
  },
  {
    icon: "◎",
    title: "Digital distractions",
    description: "Understand your focus and build healthier study habits.",
  },
];

const steps = [
  {
    title: "Bring your materials",
    description:
      "Create your subjects and upload the files you already study from.",
  },
  {
    title: "Let AI help you learn",
    description:
      "Generate summaries, quizzes, explanations, and get answers from your materials.",
  },
  {
    title: "Study with a clear plan",
    description:
      "Organize your time, track your focus, and see how far you've progressed.",
  },
];

function ArrowIcon({ className = "" }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GateIllustration() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-135 items-center justify-center">
      {/* Ambient glow */}
      <div className="sg-gate-glow absolute h-[75%] w-[75%] rounded-full bg-primary/20 blur-[90px]" />

      {/* Orbit rings */}
      <div className="absolute h-[88%] w-[88%] rounded-full border border-primary/15" />

      <div className="sg-orbit absolute h-[72%] w-[72%] rounded-full border border-dashed border-primary/30">
        <span className="absolute -top-2 left-1/2 h-4 w-4 rounded-full bg-primary shadow-lg shadow-primary/40" />
      </div>

      {/* Decorative particles */}
      <span className="sg-bounce-soft absolute left-[13%] top-[25%] h-3 w-3 rounded-full bg-primary-light" />
      <span className="sg-float absolute right-[15%] top-[30%] h-2.5 w-2.5 rounded-full bg-primary" />
      <span className="sg-float-reverse absolute bottom-[17%] left-[24%] h-3 w-3 rounded-full bg-primary-light" />

      {/* Main gate */}
      <div className="relative z-10 flex h-[76%] w-[58%] items-end justify-center">
        <div className="absolute bottom-0 h-5 w-[120%] rounded-full bg-primary-dark/15 blur-xl" />

        <div className="absolute inset-0 overflow-hidden rounded-t-[48%] border-10 border-surface bg-linear-to-b from-soft-blue to-background shadow-[0_25px_70px_color-mix(in_srgb,var(--sg-primary)_18%,transparent)]">
          <div className="absolute inset-2.5 rounded-t-[48%] border border-primary/20" />

          <div className="absolute inset-x-[12%] bottom-0 top-[15%] rounded-t-[48%] bg-linear-to-b from-surface via-soft-blue to-primary/20" />

          <div className="absolute inset-x-[20%] bottom-0 top-[22%] rounded-t-[50%] bg-surface/60 blur-2xl" />

          <div className="absolute inset-x-[24%] bottom-0 top-[22%] rounded-t-[48%] bg-linear-to-b from-surface to-soft-blue shadow-inner" />

          <div className="sg-gate-glow absolute bottom-[12%] left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-primary/30 blur-2xl" />

          {/* Gate light */}
          <div className="absolute inset-x-[35%] bottom-0 top-[35%] bg-linear-to-t from-primary/20 to-transparent blur-xl" />
        </div>

        <div className="absolute -bottom-2 h-3 w-[125%] rounded-full bg-surface shadow-lg" />
      </div>

      {/* AI Assistant floating card */}
      <div className="sg-float absolute left-0 top-[25%] z-20 w-43.75 rounded-2xl border border-border bg-surface/95 p-4 shadow-xl shadow-primary/10 backdrop-blur-xl sm:left-[-2%] sm:w-47.5">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-soft-blue text-primary">
            ✦
          </div>

          <div>
            <p className="text-[11px] font-bold text-text-main">AI Assistant</p>
            <p className="text-[9px] text-text-muted">Ready to help you</p>
          </div>

          <span className="ml-auto h-2 w-2 rounded-full bg-success" />
        </div>

        <div className="mt-4 space-y-2">
          <div className="h-2 w-full rounded-full bg-soft-blue" />
          <div className="h-2 w-[75%] rounded-full bg-background" />

          <div className="mt-3 rounded-lg bg-soft-blue p-2">
            <p className="text-[9px] font-medium text-primary-dark">
              Your next quiz is ready!
            </p>
          </div>
        </div>
      </div>

      {/* Progress card */}
      <div className="sg-float-reverse absolute bottom-[13%] right-[-1%] z-20 w-41.25 rounded-2xl border border-border bg-surface/95 p-4 shadow-xl shadow-primary/10 backdrop-blur-xl sm:w-43.75">
        <p className="text-[10px] font-semibold text-text-secondary">
          Weekly progress
        </p>

        <div className="mt-3 flex items-end justify-between">
          <p className="text-2xl font-bold text-text-main">78%</p>
          <span className="text-[10px] font-semibold text-success">+12%</span>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-soft-blue">
          <div className="sg-progress-fill h-full rounded-full bg-primary" />
        </div>

        <p className="mt-2 text-[9px] text-text-muted">
          Keep up the great work!
        </p>
      </div>

      {/* Floating label */}
      <div className="sg-bounce-soft absolute right-[5%] top-[10%] z-20 rounded-full border border-border bg-surface/90 px-4 py-2 text-[10px] font-semibold text-primary-dark shadow-lg backdrop-blur">
        ✦ Your smart learning space
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-background text-text-main">
      {/* NAVBAR */}
      <header className="relative z-50 mx-auto max-w-360 px-6 py-5 lg:px-12">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-extrabold tracking-tight">
              Study<span className="text-primary">Gate</span>
            </span>
          </Link>

          <div className="hidden items-center gap-9 text-sm font-medium text-text-secondary md:flex">
            <a href="#features" className="sg-link">
              Features
            </a>
            <a href="#how-it-works" className="sg-link">
              How it works
            </a>
            <a href="#about" className="sg-link">
              About us
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-full px-5 py-2.5 text-sm font-semibold text-text-main transition hover:bg-soft-blue sm:inline-flex"
            >
              Log in
            </Link>

            <Link
              href="/signup"
              className="sg-button inline-flex items-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-surface shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
            >
              Get Started <span className="ml-2">↗</span>
            </Link>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative mx-auto grid min-h-170 max-w-360 items-center gap-8 px-6 pb-20 pt-12 lg:grid-cols-2 lg:px-12 lg:pb-28 lg:pt-10">
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-primary/10 blur-[100px]" />
        <div className="pointer-events-none absolute right-0 top-0 h-125 w-125 rounded-full bg-primary-light/10 blur-[120px]" />

        {/* Hero copy */}
        <div className="relative z-20 max-w-162.5">
          <div className="sg-hero-enter inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-2 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-success" />
            <span className="text-xs font-semibold tracking-wide text-primary-dark">
              A smarter way to learn
            </span>
            <span className="text-primary">✦</span>
          </div>

          <h1 className="sg-hero-enter sg-hero-enter-delay-1 mt-7 text-[clamp(3rem,6vw,5.7rem)] font-extrabold leading-[1.08] tracking-[-0.055em] text-text-main">
            Open the door
            <br />
            to{" "}
            <span className="relative inline-block text-primary">
              smarter
              <span className="absolute -bottom-1 left-0 -z-10 h-3 w-full -rotate-2 rounded-full bg-primary/15" />
            </span>
            <br />
            learning.
          </h1>

          <p className="sg-hero-enter sg-hero-enter-delay-2 mt-7 max-w-130 text-base leading-8 text-text-secondary sm:text-lg">
            Your studies, your AI assistant, and your progress — all in one
            place. Study smarter, stay focused, and take control of your
            learning journey with Study Gate.
          </p>

          <div className="sg-hero-enter sg-hero-enter-delay-3 mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/signup"
              className="sg-button group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-surface shadow-xl shadow-primary/25 hover:shadow-primary/35"
            >
              Start your journey
              <ArrowIcon className=" transition-all duration-300 group-hover:translate-x-1" />
            </Link>

            <a
              href="#features"
              className="sg-button inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-7 py-4 text-sm font-bold text-text-main hover:border-primary/40 hover:bg-surface"
            >
              Explore features
            </a>
          </div>

          <div className="sg-hero-enter sg-hero-enter-delay-3 mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-7">
            <div>
              <p className="text-sm font-bold text-text-main">One platform</p>
              <p className="mt-1 text-xs text-text-muted">
                For your entire study life
              </p>
            </div>

            <div className="h-9 w-px bg-border" />

            <div>
              <p className="text-sm font-bold text-text-main">AI-powered</p>
              <p className="mt-1 text-xs text-text-muted">
                Learning assistance
              </p>
            </div>

            <div className="h-9 w-px bg-border" />

            <div>
              <p className="text-sm font-bold text-text-main">
                Progress-focused
              </p>
              <p className="mt-1 text-xs text-text-muted">
                Better study habits
              </p>
            </div>
          </div>
        </div>

        {/* Hero illustration */}
        <div className="sg-hero-enter sg-hero-enter-delay-2 relative z-10 mx-auto w-full max-w-162.5 lg:translate-x-5">
          <GateIllustration />
        </div>

        <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-[85%] -translate-x-1/2 bg-linear-to-r from-transparent via-border to-transparent" />
      </section>

      {/* ABOUT / PROBLEMS */}
      <section id="about" className="bg-surface px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-300 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Learning should feel different
            </p>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-text-main sm:text-5xl">
              Less distraction.
              <br />
              More <span className="text-primary">direction.</span>
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-text-secondary">
              Study materials scattered everywhere. No clear plan. Endless
              scrolling and constant distractions. We believe students deserve a
              better way to manage their learning.
            </p>

            <p className="mt-4 max-w-lg leading-8 text-text-secondary">
              Study Gate brings your academic life together and gives you the
              tools to make every study session count.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {problems.map((problem, index) => (
              <Reveal key={problem.title} delay={index * 100}>
                <article
                  className={`sg-card h-full rounded-3xl border border-border bg-background p-7 ${index % 2 ? "sm:mt-10" : ""}`}
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-soft-blue text-xl text-primary">
                    {problem.icon}
                  </div>

                  <h3 className="text-lg font-bold text-text-main">
                    {problem.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-text-secondary">
                    {problem.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative px-6 py-24 lg:px-12 lg:py-32">
        <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-primary/5 blur-[100px]" />

        <div className="relative mx-auto max-w-300">
          <Reveal className="mx-auto mb-16 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Everything works together
            </p>

            <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-text-main sm:text-5xl">
              One gate.{" "}
              <span className="text-primary">Endless possibilities.</span>
            </h2>

            <p className="mt-5 leading-8 text-text-secondary">
              The tools you need to organize, understand, and improve the way
              you study — all connected in one platform.
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={(index % 3) * 100}>
                <article className="sg-card sg-shine group relative h-full overflow-hidden rounded-3xl border border-border bg-surface p-7 shadow-sm">
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-soft-blue transition duration-500 group-hover:scale-150" />

                  <div className="relative">
                    <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-soft-blue text-2xl font-bold text-primary transition duration-300 group-hover:rotate-6 group-hover:bg-primary group-hover:text-surface">
                      {feature.icon}
                    </div>

                    <p className="text-[10px] font-bold tracking-[0.18em] text-primary">
                      {feature.tag}
                    </p>

                    <h3 className="mt-3 text-xl font-bold text-text-main">
                      {feature.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-text-secondary">
                      {feature.description}
                    </p>

                    <div className="mt-7 flex items-center gap-2 text-sm font-bold text-primary transition-all group-hover:gap-4">
                      Discover more <ArrowIcon />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="relative overflow-hidden bg-primary-dark px-6 py-24 text-surface lg:px-12 lg:py-32"
      >
        <div className="pointer-events-none absolute -right-40 -top-40 h-125 w-125 rounded-full border border-surface/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-87.5 w-87.5 rounded-full border border-surface/10" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-primary/20 blur-[100px]" />

        <div className="relative mx-auto max-w-300">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary-light">
              Your journey starts here
            </p>

            <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
              A better way to study,
              <br />
              <span className="text-primary-light">step by step.</span>
            </h2>

            <p className="mt-5 leading-8 text-surface/70">
              Getting started is simple. Bring your learning materials, use
              smart tools, and take charge of your progress.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 150}>
                <div className="relative h-full">
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-surface/20 bg-surface/10 text-xl font-bold text-primary-light backdrop-blur transition duration-300 hover:rotate-6 hover:scale-110">
                    0{index + 1}
                  </div>

                  {index !== 2 && (
                    <div className="absolute left-16 top-7 hidden h-px w-[calc(100%-30px)] bg-linear-to-r from-primary-light/60 to-transparent md:block" />
                  )}

                  <h3 className="text-xl font-bold">{step.title}</h3>

                  <p className="mt-4 max-w-sm text-sm leading-7 text-surface/70">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-24 lg:px-12 lg:py-32">
        <Reveal className="relative mx-auto max-w-300 overflow-hidden rounded-[36px] bg-linear-to-br from-primary via-primary to-primary-dark px-7 py-16 text-center shadow-2xl shadow-primary/20 sm:px-14 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-surface/15" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-surface/10" />

          <div className="relative">
            <div className="sg-bounce-soft mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-surface/20 bg-surface/10 text-2xl">
              ✦
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.22em] text-surface/70">
              Your next chapter starts now
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-surface sm:text-5xl">
              Your goals deserve
              <br />a smarter way forward.
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-8 text-surface/80">
              Make your study time count. Organize your learning, discover
              smarter tools, and build better habits with Study Gate.
            </p>

            <Link
              href="/signup"
              className="sg-button mt-9 inline-flex items-center gap-3 rounded-full bg-surface px-8 py-4 text-sm font-bold text-primary-dark shadow-xl hover:shadow-2xl"
            >
              Get started for free <ArrowIcon />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-surface px-6 py-10 lg:px-12">
        <div className="mx-auto flex max-w-300 flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary font-bold text-surface">
              S
            </div>

            <span className="font-extrabold text-text-main">
              Study<span className="text-primary">Gate.</span>
            </span>
          </Link>

          <p className="text-center text-xs text-text-muted">
            © 2026 Study Gate. Built for smarter learning.
          </p>

          <div className="flex gap-6 text-sm font-medium text-text-secondary">
            <Link href="/login" className="transition hover:text-primary">
              Log in
            </Link>

            <Link href="/signup" className="transition hover:text-primary">
              Sign up
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
