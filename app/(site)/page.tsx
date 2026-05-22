import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home | DEVYARA Technologies",
  description:
    "DEVYARA Technologies helps startups and growing businesses build sharper websites, mobile products, AI automation, and digital brand systems.",
};

const stats = [
  { value: "50+", label: "Projects Launched", tone: "blue" },
  { value: "8+", label: "Years Experience", tone: "blue" },
  { value: "24h", label: "Response Time", tone: "cyan" },
];

const valueProps = [
  {
    title: "Full-Stack Expertise",
    description:
      "Strategy, design, development, and deployment, all handled by one cohesive team.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 2 4 14h7l-1 8 10-13h-7l1-7Z" />
      </svg>
    ),
    tone: "blue",
  },
  {
    title: "Launch-Focused",
    description:
      "We move fast. Every project has a timeline, milestones, and a real launch date.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 15c1.5-5.5 5-9 11-10l3 3c-1 6-4.5 9.5-10 11l-4-4Z" />
        <path d="M14 7h3v3" />
        <path d="M6 14l-3 3 4 1 1 4 3-3" />
      </svg>
    ),
    tone: "blue",
    featured: true,
  },
  {
    title: "Premium Quality",
    description:
      "Your product looks and feels established. No templates, no shortcuts.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 3 1.7 4.8L19 9.5l-5.3 1.7L12 16l-1.7-4.8L5 9.5l5.3-1.7L12 3Z" />
        <path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z" />
      </svg>
    ),
    tone: "cyan",
  },
];

const process = [
  {
    number: "01",
    title: "Strategy and Planning",
    description:
      "Research your market, define your positioning, and map the entire project scope.",
  },
  {
    number: "02",
    title: "Design and Build",
    description:
      "Beautiful UI, smooth interactions, and production-ready code, all shaped in parallel.",
    featured: true,
  },
  {
    number: "03",
    title: "Launch and Optimize",
    description:
      "Deploy live, measure performance, and continuously improve based on real data.",
  },
];

const servicePreview = [
  {
    title: "Web Development",
    description:
      "Marketing sites, platforms, dashboards, built fast and right.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    ),
    tone: "blue",
  },
  {
    title: "Mobile Apps",
    description: "iOS and Android with smooth UX and clean architecture.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </svg>
    ),
    tone: "blue",
  },
  {
    title: "AI Automation",
    description:
      "Intelligent workflows and AI-powered tools for your business.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="5" width="14" height="14" rx="2" />
        <path d="M9 9h6v6H9zM3 9h2M3 15h2M19 9h2M19 15h2M9 3v2M15 3v2M9 19v2M15 19v2" />
      </svg>
    ),
    tone: "cyan",
  },
  {
    title: "UI/UX Design",
    description: "Interfaces that look premium and feel intuitive.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 19 7-7 2 2-7 7h-2v-2Z" />
        <path d="m18 13-7-7 2-2 7 7" />
        <path d="M3 21c3-1 5-3 6-6" />
      </svg>
    ),
    tone: "blue",
  },
  {
    title: "Branding",
    description: "Logo, identity systems, and complete visual guidelines.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 0-4H12a2 2 0 0 1 0-4h2a7 7 0 0 0-2-10Z" />
        <circle cx="7.5" cy="10" r="1" />
        <circle cx="10.5" cy="7" r="1" />
        <circle cx="14" cy="7.5" r="1" />
      </svg>
    ),
    tone: "blue",
  },
  {
    title: "Content and Marketing",
    description: "Copywriting, strategy, and campaigns that drive growth.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 14h4l9 5V5L8 10H4v4Z" />
        <path d="M8 10v4" />
        <path d="M19 9c1 .8 1 5 0 6" />
      </svg>
    ),
    tone: "blue",
  },
];

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="redesign-page overflow-hidden">
      <section className="redesign-hero-bg relative overflow-hidden px-4 pb-28 pt-35 md:px-8 lg:pb-32 lg:pt-45 2xl:px-0">
        <div className="relative z-10 mx-auto grid max-w-c-1390 gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="redesign-display motion-enter motion-enter-delay-1 mb-8 max-w-full text-[clamp(2.35rem,11.6vw,3.25rem)] md:text-7xl xl:text-[92px]">
              DEVYARA
              <br />
              Technologies
            </h1>

            <p className="motion-enter motion-enter-delay-2 max-w-xl text-lg leading-[1.8] text-[#7b8ba3]">
              We help startups and growing businesses build websites, mobile
              products, AI automation, brand systems, and digital experiences
              that actually work.
            </p>

            <div className="motion-enter motion-enter-delay-3 mt-12 flex flex-wrap gap-4">
              <Link href="/contact" className="redesign-btn-primary gap-2">
                <ArrowIcon />
                Discuss a Project
              </Link>
              <Link href="/services" className="redesign-btn-outline">
                Explore Services
              </Link>
            </div>

            <div className="motion-enter motion-enter-delay-4 mt-12 grid grid-cols-3 gap-5 border-t border-[#2d7aff]/10 pt-8 sm:gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p
                    className={`mb-1 text-[28px] font-extrabold leading-none ${
                      stat.tone === "cyan" ? "text-[#38bdf8]" : "text-[#2d7aff]"
                    }`}
                  >
                    {stat.value}
                  </p>
                  <p className="text-[13px] leading-snug text-[#7b8ba3]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="redesign-hero-visual motion-enter-scale motion-enter-delay-3 hidden lg:block">
            <Image
              src="/images/site/home-hero-premium.webp"
              alt="Premium dark technology environment with blue digital light"
              className="motion-image object-cover"
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 0vw"
            />
            <div className="absolute inset-0 bg-linear-to-tr from-[#060b18]/52 via-[#0a1128]/14 to-transparent" />
          </div>
        </div>

        <div className="redesign-orbit float-anim pointer-events-none absolute right-[5%] top-[-10%] hidden h-[400px] w-[400px] opacity-30 lg:block">
          <span />
          <span />
          <span />
        </div>
      </section>

      <div className="redesign-glow-line" />

      <section className="redesign-section px-4 md:px-8 2xl:px-0">
        <div className="mx-auto max-w-c-1235">
          <div className="motion-enter mx-auto mb-16 max-w-4xl text-center">
            <p className="redesign-kicker mb-3">Why Choose DEVYARA</p>
            <h2 className="redesign-display text-4xl md:text-5xl xl:text-[52px]">
              Everything you need to launch and grow
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {valueProps.map((item, index) => (
              <div
                key={item.title}
                className={`redesign-card-surface motion-enter motion-surface flex flex-col ${
                  item.featured ? "redesign-card-featured" : ""
                } ${
                  [
                    "motion-enter-delay-1",
                    "motion-enter-delay-2",
                    "motion-enter-delay-3",
                  ][index] ?? ""
                }`}
              >
                <div
                  className={`redesign-icon-box redesign-icon-box-lg mb-6 ${
                    item.tone === "cyan" ? "redesign-icon-cyan" : ""
                  }`}
                >
                  {item.icon}
                </div>
                <h3 className="mb-3 text-lg font-bold leading-tight text-[#e8ecf2]">
                  {item.title}
                </h3>
                <p className="grow text-[15px] leading-[1.7] text-[#7b8ba3]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="redesign-glow-line" />

      <section className="redesign-section px-4 md:px-8 2xl:px-0">
        <div className="mx-auto grid max-w-c-1235 gap-12 lg:grid-cols-5 lg:items-center">
          <div className="motion-enter lg:col-span-2">
            <p className="redesign-kicker mb-3">How We Work</p>
            <h2 className="redesign-display mb-8 text-4xl md:text-5xl">
              Three-phase approach to success
            </h2>
            <p className="max-w-xl text-base leading-[1.8] text-[#7b8ba3]">
              From initial strategy through launch and beyond, we keep you
              aligned and moving forward.
            </p>
          </div>

          <div className="space-y-6 lg:col-span-3">
            {process.map((item, index) => (
              <div
                key={item.title}
                className={`redesign-process-card motion-enter flex items-start gap-6 p-8 ${
                  item.featured ? "redesign-process-card-elevated" : ""
                } ${
                  [
                    "motion-enter-delay-1",
                    "motion-enter-delay-2",
                    "motion-enter-delay-3",
                  ][index] ?? ""
                }`}
              >
                <p className="min-w-[60px] text-5xl font-extrabold leading-none text-[#2d7aff]/20">
                  {item.number}
                </p>
                <div>
                  <h3 className="mb-2 text-lg font-bold text-[#e8ecf2]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#7b8ba3]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="redesign-glow-line" />

      <section className="redesign-section px-4 md:px-8 2xl:px-0">
        <div className="mx-auto max-w-c-1235">
          <div className="motion-enter mx-auto mb-16 max-w-4xl text-center">
            <p className="redesign-kicker mb-3">Our Services</p>
            <h2 className="redesign-display text-4xl md:text-5xl xl:text-[52px]">
              Built for your growth
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicePreview.map((service, index) => (
              <div
                key={service.title}
                className={`redesign-card-surface motion-enter motion-surface text-center ${
                  [
                    "motion-enter-delay-1",
                    "motion-enter-delay-2",
                    "motion-enter-delay-3",
                  ][index % 3] ?? ""
                }`}
              >
                <div
                  className={`redesign-icon-box mx-auto mb-4 ${
                    service.tone === "cyan" ? "redesign-icon-cyan" : ""
                  }`}
                >
                  {service.icon}
                </div>
                <h3 className="mb-2 text-base font-bold text-[#e8ecf2]">
                  {service.title}
                </h3>
                <p className="text-sm leading-[1.6] text-[#7b8ba3]">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="motion-enter mt-12 text-center">
            <Link href="/services" className="redesign-btn-outline">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <div className="redesign-glow-line" />

      <section className="px-4 py-28 md:px-8 lg:py-32 2xl:px-0">
        <div className="redesign-cta motion-enter-scale mx-auto max-w-c-1235 text-center">
          <h2 className="redesign-display mb-6 text-4xl md:text-5xl xl:text-[56px]">
            Ready to launch something great?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-[1.8] text-[#7b8ba3]">
            Let&apos;s talk about your vision. Whether it is a website, app, or
            complete digital system, we are ready to help.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="redesign-btn-primary gap-2">
              <ArrowIcon />
              Start a Conversation
            </Link>
            <Link href="/about" className="redesign-btn-outline">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
