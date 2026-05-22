import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | DEVYARA Technologies",
  description:
    "Explore DEVYARA Technologies services including web development, mobile apps, AI automation, design, content, marketing, and custom software.",
};

const services = [
  {
    code: "01",
    label: "Web",
    title: "Web Development",
    description:
      "Marketing sites, platforms, dashboards, and web apps built fast and built right.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    ),
    tone: "blue",
  },
  {
    code: "02",
    label: "Mobile",
    title: "Mobile App Development",
    description:
      "iOS and Android apps with smooth UX, clean architecture, and reliable performance.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </svg>
    ),
    tone: "blue",
  },
  {
    code: "03",
    label: "AI",
    title: "AI Automation",
    description:
      "Intelligent workflows, chatbots, data pipelines, and AI-powered tools for your business.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="5" width="14" height="14" rx="2" />
        <path d="M9 9h6v6H9zM3 9h2M3 15h2M19 9h2M19 15h2M9 3v2M15 3v2M9 19v2M15 19v2" />
      </svg>
    ),
    tone: "cyan",
    featured: true,
  },
  {
    code: "04",
    label: "Design",
    title: "UI/UX Design",
    description:
      "Interfaces that look premium and feel intuitive, research-backed and carefully detailed.",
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
    code: "05",
    label: "Brand",
    title: "Branding and Identity",
    description:
      "Logo, typography, color systems, visual direction, and a complete brand foundation.",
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
    code: "06",
    label: "Growth",
    title: "Content and Marketing",
    description:
      "Copywriting, content strategy, SEO, and digital campaigns that support real growth.",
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

export default function ServicesPage() {
  return (
    <main className="redesign-page overflow-hidden">
      <section className="redesign-hero-bg relative overflow-hidden px-4 pb-20 pt-35 md:px-8 lg:pt-45 xl:pt-50 2xl:px-0">
        <div className="relative z-10 mx-auto grid max-w-c-1235 gap-12 lg:grid-cols-[0.95fr_0.8fr] lg:items-center">
          <div className="motion-enter">
            <p className="redesign-kicker mb-6">What We Do</p>
            <h1 className="redesign-display mb-5 max-w-3xl text-5xl md:text-6xl xl:text-[68px]">
              Services built for startups that move fast.
            </h1>
            <p className="max-w-xl text-lg leading-[1.75] text-[#7b8ba3]">
              From brand strategy to production code to AI automation,
              everything you need to launch and grow under one roof.
            </p>
          </div>

          <div className="redesign-tall-image motion-enter-scale motion-enter-delay-2">
            <Image
              src="/images/site/services-stack.webp"
              alt="Layered DEVYARA services visual"
              className="motion-image object-cover"
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#060b18]/60 via-transparent to-[#060b18]/8" />
          </div>
        </div>
      </section>

      <div className="redesign-glow-line" />

      <section className="redesign-section px-4 md:px-8 2xl:px-0">
        <div className="mx-auto max-w-c-1235">
          <div className="motion-enter mb-14 max-w-3xl">
            <p className="redesign-kicker mb-4">Service Map</p>
            <h2 className="redesign-display text-4xl md:text-5xl xl:text-[52px]">
              Everything required to launch and improve.
            </h2>
          </div>

          <div className="redesign-service-grid">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`redesign-card-surface redesign-service-card motion-enter motion-surface ${
                  service.featured ? "redesign-card-featured" : ""
                } ${
                  [
                    "motion-enter-delay-1",
                    "motion-enter-delay-2",
                    "motion-enter-delay-3",
                  ][index % 3] ?? ""
                }`}
              >
                <div className="mb-5 flex items-center gap-4">
                  <div
                    className={`redesign-icon-box redesign-icon-box-lg ${
                      service.tone === "cyan" ? "redesign-icon-cyan" : ""
                    }`}
                  >
                    {service.icon}
                  </div>
                </div>
                <p className="mb-6 text-sm font-extrabold text-[#2d7aff]">
                  {service.code}
                </p>
                <h3 className="mb-3 text-xl font-bold text-[#e8ecf2]">
                  {service.title}
                </h3>
                <p className="max-w-2xl text-sm leading-[1.75] text-[#7b8ba3]">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 pt-4 md:px-8 lg:pb-30 2xl:px-0">
        <div className="redesign-cta motion-enter-scale mx-auto max-w-c-1235 text-center">
          <h2 className="redesign-display mb-5 text-4xl md:text-5xl">
            Need something specific?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-base leading-[1.7] text-[#7b8ba3]">
            Tell us what you are building. We will tell you how we can help.
          </p>
          <Link href="/contact" className="redesign-btn-primary gap-2">
            <ArrowIcon />
            Discuss Your Project
          </Link>
        </div>
      </section>
    </main>
  );
}
