import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | DEVYARA Technologies",
  description:
    "Learn about DEVYARA Technologies, a digital partner for startups and growing businesses that need sharper websites, mobile products, AI automation, branding, and software execution.",
};

const strengths = [
  {
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      </svg>
    ),
    title: "Business-first planning",
    description:
      "We start with your business model and market position, not mood boards.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        <path d="m18 16 .8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8L18 16Z" />
      </svg>
    ),
    title: "Premium digital presence",
    description:
      "Design, copy, and interactions that make your brand feel established and trustworthy.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="5" width="14" height="14" rx="2" />
        <path d="M9 9h6v6H9zM3 9h2M3 15h2M19 9h2M19 15h2M9 3v2M15 3v2M9 19v2M15 19v2" />
      </svg>
    ),
    title: "Practical AI and systems",
    description:
      "Automation and intelligence baked into your workflows, not bolted on as an afterthought.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 2 4 14h7l-1 8 10-13h-7l1-7Z" />
      </svg>
    ),
    title: "Launch-minded execution",
    description:
      "Every engagement has a clear timeline and a real launch at the end.",
  },
];

export default function AboutPage() {
  return (
    <main className="redesign-page overflow-hidden">
      <section className="px-4 pb-20 pt-35 md:px-8 lg:pt-45 xl:pt-50 2xl:px-0">
        <div className="mx-auto grid max-w-c-1235 gap-12 lg:grid-cols-5 lg:items-start">
          <div className="motion-enter lg:col-span-3">
            <p className="redesign-kicker mb-6">About Us</p>
            <h1 className="redesign-display mb-10 max-w-3xl text-5xl md:text-6xl xl:text-[64px]">
              Built for founders who need the brand, product, and system to
              click.
            </h1>

            <div className="grid gap-6 sm:grid-cols-3">
              <div className="redesign-stat-block">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#2d7aff]">
                  Principle 1
                </p>
                <h2 className="mb-2 font-semibold text-[#e8ecf2]">
                  Position before pixels
                </h2>
                <p className="text-xs leading-[1.7] text-[#7b8ba3]">
                  Strategy first, design second. Always.
                </p>
              </div>
              <div className="redesign-stat-block">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#2d7aff]">
                  Principle 2
                </p>
                <h2 className="mb-2 font-semibold text-[#e8ecf2]">
                  Design and build in one flow
                </h2>
                <p className="text-xs leading-[1.7] text-[#7b8ba3]">
                  One team, end to end, with no handoff gaps.
                </p>
              </div>
              <div className="redesign-stat-block">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#2d7aff]">
                  Principle 3
                </p>
                <h2 className="mb-2 font-semibold text-[#e8ecf2]">
                  Systems ready to improve
                </h2>
                <p className="text-xs leading-[1.7] text-[#7b8ba3]">
                  Built to measure, learn, and get better.
                </p>
              </div>
            </div>
          </div>

          <div className="redesign-tall-image motion-enter-scale motion-enter-delay-2 lg:col-span-2">
            <Image
              src="/images/site/about-team.webp"
              alt="DEVYARA team atmosphere"
              className="motion-image object-cover"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#060b18]/72 via-transparent to-[#060b18]/8" />
          </div>
        </div>
      </section>

      <div className="redesign-glow-line" />

      <section className="redesign-section px-4 md:px-8 2xl:px-0">
        <div className="mx-auto grid max-w-c-1235 gap-16 lg:grid-cols-2 lg:items-center">
          <div className="redesign-img-panel motion-enter-scale motion-enter-delay-2">
            <Image
              src="/images/site/home-capabilities.webp"
              alt="DEVYARA connected digital system visual"
              className="motion-image object-cover"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#060b18]/64 via-transparent to-[#060b18]/8" />
          </div>

          <div className="motion-enter motion-enter-delay-1">
            <p className="redesign-kicker mb-4">Who We Are</p>
            <h2 className="redesign-display mb-6 max-w-2xl text-4xl md:text-5xl">
              A digital studio for startups that need real results.
            </h2>
            <p className="mb-4 max-w-2xl text-base leading-[1.85] text-[#7b8ba3]">
              DEVYARA Technologies is a full-service digital studio. We combine
              strategy, design, engineering, and automation to help founders
              launch and grow their businesses online.
            </p>
            <p className="max-w-2xl text-base leading-[1.85] text-[#7b8ba3]">
              Every project is custom, built around your market, your audience,
              and your goals. From brand identity to production-ready code to
              AI-powered workflows.
            </p>
          </div>
        </div>
      </section>

      <div className="redesign-glow-line" />

      <section className="redesign-section px-4 md:px-8 2xl:px-0">
        <div className="mx-auto max-w-c-1235">
          <div className="mb-15 text-center">
            <p className="redesign-kicker mb-4">Strengths</p>
            <h2 className="redesign-display motion-enter text-4xl md:text-5xl">
              What Makes Us Useful
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {strengths.map((item, index) => (
              <div
                key={item.title}
                className={`redesign-card-surface motion-enter ${
                  [
                    "motion-enter-delay-1",
                    "motion-enter-delay-2",
                    "motion-enter-delay-3",
                    "motion-enter-delay-4",
                  ][index] ?? ""
                }`}
              >
                <div className="redesign-icon-box mb-5">{item.icon}</div>
                <h3 className="mb-3 text-xl font-semibold text-[#e8ecf2]">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.75] text-[#7b8ba3]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 pt-4 md:px-8 lg:pb-30 2xl:px-0">
        <div className="redesign-cta motion-enter-scale mx-auto max-w-c-1235 text-center">
          <h2 className="redesign-display mb-5 text-4xl md:text-5xl">
            Ready to work with a team that gets it?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-base leading-[1.7] text-[#7b8ba3]">
            Tell us about your project.
          </p>
          <Link href="/contact" className="redesign-btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
