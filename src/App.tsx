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
  { label: "Product", href: "#product" },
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
                  Live language access for every room.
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
        <p className="eyebrow">Live language access for every room</p>
        <h1>
          Speak once.
          <span>Everyone understands.</span>
        </h1>
        <p className="hero-summary">
          Live translated audio and captions for classrooms, training rooms,
          and presentations, delivered through the browser.
        </p>
        <div className="hero-actions">
          <Button asChild size="lg" className="primary-cta">
            <a href="#product">
              Explore product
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
        <h2>A room should not lose meaning in translation.</h2>
        <p>
          Prastuti helps a presenter reach multilingual audiences without
          receiver hardware, attendee accounts, or one AI stream per person.
        </p>
        <div className="story-points">
          <div>
            <SubtitlesIcon weight="duotone" />
            <p>
              Source and translated captions stay visible when the room or
              network gets difficult.
            </p>
          </div>
          <div>
            <HeadphonesIcon weight="duotone" />
            <p>
              Attendees choose a language and listen through their own phone
              and headphones.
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
      copy: "The presenter uses a laptop microphone or venue mixer.",
      icon: MicrophoneStageIcon,
    },
    {
      title: "Translate",
      copy: "Context, terminology, and code-switching shape each language.",
      icon: TranslateIcon,
    },
    {
      title: "Listen",
      copy: "Shared audio and captions reach every attendee browser.",
      icon: HeadphonesIcon,
    },
  ]

  return (
    <section className="flow section-shell motion-reveal">
      <div className="section-heading">
        <h2>One presenter. Shared language channels.</h2>
        <p>
          Translation is generated once per active language, then delivered to
          everyone who selected it.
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
        <h2>Built for the hard parts of real rooms.</h2>
        <p>
          Indian code-switching, technical terms, noisy audio, and variable
          connectivity are product requirements, not edge cases.
        </p>
      </div>

      <div className="bento-grid">
        <article className="bento-context">
          <PresentationChartIcon weight="duotone" />
          <h3>Presentation context</h3>
          <p>
            Slides and glossaries protect names, abbreviations, numbers, and
            domain terms.
          </p>
        </article>

        <article className="bento-language">
          <div className="language-script" aria-hidden="true">
            ಕನ್ನಡ
          </div>
          <TranslateIcon weight="duotone" />
          <h3>Indian code-switching</h3>
          <p>
            Language evaluation starts with Kannada and English, then expands
            through evidence.
          </p>
        </article>

        <article className="bento-room">
          <img
            src={`${baseUrl}images/prastuti-classroom.jpg`}
            alt="A multilingual technical classroom using Prastuti"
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
            Captions-only and low-bandwidth modes keep the session useful when
            audio cannot.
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
        <h2>Pay only for product usage.</h2>
        <p>
          No subscriptions or capacity plans. Organizers prepay into a wallet,
          see the estimate before a session, and settle against actual metered
          work.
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
        <h2>Local by default. Serverless when deployed.</h2>
        <p>
          Product flows run without cloud accounts. PostgreSQL and Valkey are
          optional for integration work, while production boundaries remain
          provider-neutral.
        </p>
        <div className="architecture-signals">
          <span>
            <BracketsCurlyIcon weight="duotone" />
            TypeScript application code
          </span>
          <span>
            <CloudArrowUpIcon weight="duotone" />
            Compute scales down when idle
          </span>
          <span>
            <ShieldCheckIcon weight="duotone" />
            Managed secrets and scoped tokens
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
      <h2>Built in the open, with release discipline.</h2>
      <p>
        The public website source is available now. The product repository will
        follow after its license, security, and governance checks are complete.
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
        <p>Live language access for classrooms, training, and presentations.</p>
      </div>
      <div className="footer-links">
        <a href="#product">Product</a>
        <a href="#architecture">Architecture</a>
        <a href="#credits">Credits</a>
        <a href={repositoryUrl}>GitHub</a>
      </div>
      <p className="footer-note">
        Prastuti is under active development. Production speech, payments, and
        realtime integrations are not yet generally available.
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
