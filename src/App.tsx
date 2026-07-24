import { useEffect, useState } from "react"
import {
  ArrowRightIcon,
  BracketsCurlyIcon,
  CheckCircleIcon,
  CloudArrowUpIcon,
  CoinsIcon,
  DatabaseIcon,
  GithubLogoIcon,
  HeadphonesIcon,
  ListIcon,
  MicrophoneStageIcon,
  MoonIcon,
  PresentationChartIcon,
  ShieldCheckIcon,
  SubtitlesIcon,
  SunIcon,
  TranslateIcon,
  UsersThreeIcon,
  WaveformIcon,
  WifiHighIcon,
} from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const repositoryUrl = "https://github.com/vins13pattar/prastuti-website"
const baseUrl = import.meta.env.BASE_URL

const navigation = [
  { label: "Vision", href: "#product" },
  { label: "Architecture", href: "#architecture" },
  { label: "Credits", href: "#credits" },
  { label: "Open source", href: "#open-source" },
]

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Prastuti home">
      <span className="brand-mark" aria-hidden="true">
        <WaveformIcon weight="bold" />
      </span>
      <span>Prastuti</span>
    </a>
  )
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light")

  useEffect(() => {
    setTheme(
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    )
  }, [])

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light"
    document.documentElement.classList.toggle("dark", nextTheme === "dark")
    window.localStorage.setItem("prastuti-theme", nextTheme)
    setTheme(nextTheme)
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {theme === "light" ? (
        <MoonIcon weight="bold" />
      ) : (
        <SunIcon weight="bold" />
      )}
    </Button>
  )
}

function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Brand />

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <Button asChild className="desktop-github" size="lg">
            <a href={repositoryUrl}>
              <GithubLogoIcon weight="bold" />
              View GitHub
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="mobile-menu-button"
                aria-label="Open navigation"
              >
                <ListIcon weight="bold" />
              </Button>
            </SheetTrigger>
            <SheetContent className="mobile-sheet">
              <SheetHeader>
                <SheetTitle>Prastuti</SheetTitle>
                <SheetDescription>
                  India-first presentation translation.
                </SheetDescription>
              </SheetHeader>
              <nav className="mobile-nav" aria-label="Mobile navigation">
                {navigation.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <a className="mobile-github" href={repositoryUrl}>
                    <GithubLogoIcon weight="bold" />
                    View GitHub
                  </a>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">India-first presentation translation</p>
        <h1>
          One presentation.
          <span>Many languages.</span>
        </h1>
        <p className="hero-summary">
          Prastuti is being developed as an open-source product for delivering
          translated captions and shared audio to attendee phones, starting
          with Kannada, English, Hindi, and Telugu.
        </p>
        <div className="hero-actions">
          <Button asChild size="lg" className="primary-cta">
            <a href="#product">
              Read the product vision
              <ArrowRightIcon weight="bold" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="secondary-cta">
            <a href={repositoryUrl}>
              <GithubLogoIcon weight="bold" />
              View GitHub
            </a>
          </Button>
        </div>
      </div>

      <div className="hero-media">
        <img
          src={`${baseUrl}images/prastuti-classroom.webp`}
          alt="A presenter leading a technical class while learners follow translated audio and captions on their phones"
          width="1400"
          height="876"
          fetchPriority="high"
        />
      </div>
    </section>
  )
}

function ProductStory() {
  return (
    <section className="story section-shell motion-reveal" id="product">
      <div className="story-image">
        <img
          src={`${baseUrl}images/prastuti-listeners.webp`}
          alt="Two learners using phones and earbuds during a live presentation"
          width="1100"
          height="825"
          loading="lazy"
        />
      </div>
      <div className="story-copy">
        <h2>Built for multilingual technical learning in India.</h2>
        <p>
          The first use case is a trainer who speaks Kannada with English
          technical terms while learners follow in Kannada, English, Hindi, or
          Telugu. The intended attendee experience needs only a browser, phone,
          and headphones.
        </p>
        <div className="story-points">
          <div>
            <SubtitlesIcon weight="duotone" />
            <p>
              Captions appear first so useful text does not wait for
              synthesized speech.
            </p>
          </div>
          <div>
            <HeadphonesIcon weight="duotone" />
            <p>
              One shared audio channel per language avoids generating a
              separate translation for every attendee.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductFlow() {
  const stages = [
    {
      title: "Capture",
      copy: "A presenter uses a laptop microphone or a cleaner venue mixer feed.",
      icon: MicrophoneStageIcon,
    },
    {
      title: "Understand",
      copy: "Slides, glossaries, prior segments, and code-switching inform the pipeline.",
      icon: TranslateIcon,
    },
    {
      title: "Deliver",
      copy: "Each active language becomes one shared caption and audio channel.",
      icon: HeadphonesIcon,
    },
  ]

  return (
    <section className="flow section-shell motion-reveal">
      <div className="section-heading">
        <h2>One source. One shared channel per language.</h2>
        <p>
          The target architecture transcribes one presenter stream, generates
          each requested language once, then fans it out to every listener who
          selected that language.
        </p>
      </div>
      <ol className="flow-track">
        {stages.map((stage) => {
          const Icon = stage.icon
          return (
            <li key={stage.title}>
              <span className="flow-icon">
                <Icon weight="duotone" />
              </span>
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.copy}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function HardParts() {
  return (
    <section className="hard-parts section-shell motion-reveal">
      <div className="section-heading">
        <h2>What Prastuti is being designed to handle.</h2>
        <p>
          Indian code-switching, technical terms, noisy audio, and variable
          connectivity define the product requirements and the pilot
          evaluation plan.
        </p>
      </div>

      <div className="bento-grid">
        <article className="bento-context">
          <PresentationChartIcon weight="duotone" />
          <h3>Presentation context</h3>
          <p>
            Planned slide and glossary ingestion protects names,
            abbreviations, numbers, and domain terms.
          </p>
        </article>

        <article className="bento-language">
          <div className="language-script" aria-hidden="true">
            ಕನ್ನಡ
          </div>
          <TranslateIcon weight="duotone" />
          <h3>Indian code-switching</h3>
          <p>
            Evaluation starts with Kannada and English technical speech, then
            expands to Hindi and Telugu through measured pilot evidence.
          </p>
        </article>

        <article className="bento-room">
          <img
            src={`${baseUrl}images/prastuti-classroom.jpg`}
            alt="Concept image of a multilingual technical classroom"
            width="1536"
            height="1024"
            loading="lazy"
          />
          <div>
            <UsersThreeIcon weight="duotone" />
            <h3>One-to-many by design</h3>
          </div>
        </article>

        <article className="bento-network">
          <WifiHighIcon weight="duotone" />
          <h3>Variable networks</h3>
          <p>
            Planned captions-only and low-bandwidth modes provide a fallback
            when translated audio cannot recover.
          </p>
        </article>
      </div>
    </section>
  )
}

function Credits() {
  return (
    <section className="credits section-shell motion-reveal" id="credits">
      <div className="credits-number" aria-label="Credits expire after 365 days">
        <span>365</span>
        <p>days from each credit load</p>
      </div>
      <div className="credits-copy">
        <CoinsIcon weight="duotone" />
        <h2>Prepaid credits, without plans.</h2>
        <p>
          The working prototype estimates session usage, models separate
          365-day credit lots, and allocates the earliest-expiring credits
          first. Real checkout, refunds, taxes, and public rates still require
          provider and legal decisions.
        </p>
        <div className="credit-rules">
          <span>
            <CheckCircleIcon weight="fill" />
            Earliest-expiring credits are used first
          </span>
          <span>
            <CheckCircleIcon weight="fill" />
            Unused reservations return without changing expiry
          </span>
        </div>
      </div>
    </section>
  )
}

function Architecture() {
  return (
    <section
      className="architecture section-shell motion-reveal"
      id="architecture"
    >
      <div className="architecture-copy">
        <h2>A working local prototype today.</h2>
        <p>
          The Next.js product slice runs with deterministic mocks and no cloud
          accounts. It includes session setup, a live-console preview, credit
          estimates, simulated top-ups, database schema, tests, and a local
          smoke path.
        </p>
        <div className="architecture-signals">
          <span>
            <BracketsCurlyIcon weight="duotone" />
            Next.js and TypeScript product slice
          </span>
          <span>
            <CloudArrowUpIcon weight="duotone" />
            Infrastructure-free mock mode
          </span>
          <span>
            <ShieldCheckIcon weight="duotone" />
            Optional PostgreSQL and Valkey
          </span>
        </div>
      </div>

      <div className="terminal" aria-label="Local development commands">
        <div className="terminal-title">
          <DatabaseIcon weight="duotone" />
          <span>Run locally</span>
        </div>
        <pre>
          <code>
            <span>cd apps/web</span>
            <span>pnpm install</span>
            <span>pnpm dev</span>
            <span className="terminal-comment"># full local verification</span>
            <span>pnpm verify</span>
          </code>
        </pre>
      </div>
    </section>
  )
}

function OpenSource() {
  return (
    <section
      className="open-source section-shell motion-reveal"
      id="open-source"
    >
      <GithubLogoIcon weight="duotone" />
      <h2>Open source, with the boundary documented.</h2>
      <p>
        The website source is public under the MIT License. The product code
        also carries an MIT License and is being prepared for public release
        after the remaining repository settings and release checks are
        complete.
      </p>
      <Button asChild size="lg" className="primary-cta">
        <a href={repositoryUrl}>
          View GitHub
          <ArrowRightIcon weight="bold" />
        </a>
      </Button>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-primary">
        <Brand />
        <p>India-first presentation translation, beginning with technical learning.</p>
      </div>
      <div className="footer-links">
        <a href="#product">Product</a>
        <a href="#architecture">Architecture</a>
        <a href="#credits">Credits</a>
        <a href={repositoryUrl}>GitHub</a>
      </div>
      <p className="footer-note">
        Prastuti is under active development. The current build is a verifiable
        prototype; live speech, realtime delivery, identity, uploads, and
        payments are not implemented yet.
      </p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <ProductStory />
        <ProductFlow />
        <HardParts />
        <Credits />
        <Architecture />
        <OpenSource />
      </main>
      <SiteFooter />
    </>
  )
}
