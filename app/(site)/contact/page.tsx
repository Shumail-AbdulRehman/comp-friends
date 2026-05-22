import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | DEVYARA Technologies",
  description:
    "Contact DEVYARA Technologies to discuss a website, mobile app, AI automation, branding, content, marketing, or custom software project.",
};

const contactCards = [
  {
    title: "Email",
    description: "For general inquiries and project discussions.",
    value: "devyarasolutions@gmail.com",
    href: "mailto:devyarasolutions@gmail.com",
    icon: "mail",
    accent: "blue",
  },
  {
    title: "Phone",
    description: "Call or WhatsApp us for direct project conversations.",
    value: "+92 304 1659109 / +92 304 2840055",
    icon: "phone",
    accent: "cyan",
  },
  {
    title: "Response Time",
    description: "We typically get back within 24 hours on business days.",
    value: "Mon-Fri, 9 AM - 6 PM",
    icon: "clock",
    accent: "blue",
  },
  {
    title: "Availability",
    description: "We work with clients globally across time zones.",
    value: "Remote-first team",
    icon: "globe",
    accent: "cyan",
  },
];

const processSteps = [
  {
    step: "01",
    title: "We review",
    description:
      "Your message goes to our team. We read every submission carefully.",
  },
  {
    step: "02",
    title: "We respond",
    description:
      "You will hear from us within 24 hours with initial thoughts and next steps.",
  },
  {
    step: "03",
    title: "We schedule a call",
    description: "We discuss your vision in depth and explore how we can help.",
  },
];

const faqs = [
  {
    question: "What is your typical project timeline?",
    answer:
      "It depends on scope, but most projects take 8-16 weeks from kickoff to launch. We can discuss your specific timeline during the initial call.",
  },
  {
    question: "Do you work with early-stage startups?",
    answer:
      "Yes. We work with founders who have big ideas and lean resources, then help them get to market efficiently.",
  },
  {
    question: "Can you work with my existing team?",
    answer:
      "Yes. We can work alongside your developers, designers, or marketing team. Collaboration is part of the process.",
  },
  {
    question: "What is included after launch?",
    answer:
      "We offer ongoing support and optimization. Maintenance, improvements, and growth support can be shaped around your needs.",
  },
];

const inputClass =
  "w-full rounded-[12px] border border-white/10 bg-[#060b18]/45 px-4 py-3.5 text-[15px] text-white outline-none transition duration-300 placeholder:text-white/38 focus:border-primary focus:bg-[#060b18]/70";

const phoneNumbers = [
  {
    label: "+92 304 1659109",
    href: "tel:+923041659109",
  },
  {
    label: "+92 304 2840055",
    href: "tel:+923042840055",
  },
];

function ContactIcon({ name, accent }: { name: string; accent: string }) {
  const colorClass = accent === "cyan" ? "text-[#38bdf8]" : "text-primary";

  if (name === "clock") {
    return (
      <svg
        aria-hidden="true"
        className={colorClass}
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path
          d="M12 7v5l3.25 2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "globe") {
    return (
      <svg
        aria-hidden="true"
        className={colorClass}
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path
          d="M3 12h18M12 3c2.25 2.45 3.38 5.45 3.38 9S14.25 18.55 12 21c-2.25-2.45-3.38-5.45-3.38-9S9.75 5.45 12 3Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "phone") {
    return (
      <svg
        aria-hidden="true"
        className={colorClass}
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.28-.28.68-.37 1.04-.25 1.14.38 2.37.59 3.55.59.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.18.2 2.41.59 3.55.11.36.03.76-.26 1.04l-2.21 2.2Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={colorClass}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="m4 7 8 6 8-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M14 2 7.25 8.75M14 2l-4 12-2.75-5.25L2 6l12-4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <main className="site-shell overflow-hidden pb-20 pt-35 lg:pb-25 lg:pt-45 xl:pb-30 xl:pt-50">
      <section className="px-4 md:px-8 2xl:px-0">
        <div className="motion-enter mx-auto max-w-3xl text-center">
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.24em] text-primary">
            Get In Touch
          </p>
          <h1 className="site-display mb-6 text-5xl md:text-6xl xl:text-[72px]">
            Let&apos;s build something worth launching.
          </h1>
          <p className="site-lead mx-auto max-w-3xl">
            We are here to discuss your vision, answer questions, and explore
            how we can help bring your project to life. Reach out and we will
            respond within one business day.
          </p>
        </div>
      </section>

      <div className="glow-line mt-18" />

      <section className="site-section-pad px-4 md:px-8 2xl:px-0">
        <div className="mx-auto max-w-c-1235">
          <div className="mb-20 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {contactCards.map((card) => {
              const isPhoneCard = card.icon === "phone";
              const value = isPhoneCard ? (
                <div className="mx-auto flex max-w-[16rem] flex-col items-center gap-1.5 text-[15px] font-semibold text-[#38bdf8] sm:text-base">
                  {phoneNumbers.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="whitespace-nowrap transition hover:text-primary"
                    >
                      {phone.label}
                    </a>
                  ))}
                </div>
              ) : card.href ? (
                <a
                  href={card.href}
                  className="font-medium text-primary transition hover:text-[#38bdf8]"
                >
                  {card.value}
                </a>
              ) : (
                <p
                  className={`font-medium ${
                    card.accent === "cyan" ? "text-[#38bdf8]" : "text-white"
                  }`}
                >
                  {card.value}
                </p>
              );

              return (
                <div
                  key={card.title}
                  className="site-panel-soft motion-enter motion-surface rounded-[20px] px-8 py-10 text-center"
                >
                  <div
                    className={`mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-[12px] ${
                      card.accent === "cyan"
                        ? "bg-[#38bdf8]/8"
                        : "bg-primary/10"
                    }`}
                  >
                    <ContactIcon name={card.icon} accent={card.accent} />
                  </div>
                  <h2 className="site-heading mb-2 text-metatitle3 font-bold">
                    {card.title}
                  </h2>
                  <p className="site-copy mx-auto mb-4 max-w-[18rem] leading-relaxed">
                    {card.description}
                  </p>
                  {value}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 2xl:px-0">
        <div className="mx-auto grid max-w-c-1235 items-start gap-12 lg:grid-cols-[minmax(0,0.62fr)_minmax(20rem,0.38fr)] xl:gap-16">
          <div className="motion-enter">
            <h2 className="site-display mb-4 text-4xl md:text-5xl">
              Tell us about your project
            </h2>
            <p className="site-copy mb-12 max-w-2xl text-regular leading-relaxed">
              Share your vision, timeline, and goals. The more useful context
              you provide, the better we can understand how to help.
            </p>

            <form action="#" method="POST" className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="site-heading mb-3 block text-sm font-medium"
                  >
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="site-heading mb-3 block text-sm font-medium"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="site-heading mb-3 block text-sm font-medium"
                >
                  Company
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  placeholder="Your company name"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="site-heading mb-3 block text-sm font-medium"
                >
                  What are you most interested in?
                </label>
                <select
                  id="service"
                  name="service"
                  className={`${inputClass} cursor-pointer`}
                  defaultValue=""
                >
                  <option value="" className="bg-[#060b18]">
                    Select a service...
                  </option>
                  <option value="web-development" className="bg-[#060b18]">
                    Web Development
                  </option>
                  <option value="mobile-app" className="bg-[#060b18]">
                    Mobile App Development
                  </option>
                  <option value="ai-automation" className="bg-[#060b18]">
                    AI Automation
                  </option>
                  <option value="ui-ux" className="bg-[#060b18]">
                    UI/UX Design
                  </option>
                  <option value="branding" className="bg-[#060b18]">
                    Branding &amp; Identity
                  </option>
                  <option value="content-marketing" className="bg-[#060b18]">
                    Content &amp; Marketing
                  </option>
                  <option value="custom-software" className="bg-[#060b18]">
                    Custom Software
                  </option>
                  <option value="multiple" className="bg-[#060b18]">
                    Multiple services
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="project"
                  className="site-heading mb-3 block text-sm font-medium"
                >
                  Tell us about your project *
                </label>
                <textarea
                  id="project"
                  name="project"
                  rows={6}
                  required
                  placeholder="What are you building? What are your goals? What is your timeline?"
                  className={`${inputClass} min-h-[168px] resize-y`}
                />
              </div>

              <button
                type="submit"
                className="motion-button inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 text-regular font-bold text-white transition hover:bg-primaryho"
              >
                <SendIcon />
                Send Message
              </button>
            </form>
          </div>

          <aside className="site-panel-strong motion-enter motion-surface rounded-[20px] px-8 py-10 lg:sticky lg:top-30">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-primary">
              What Happens Next
            </p>
            <h2 className="site-heading mb-8 text-metatitle3 font-bold">
              Our process
            </h2>

            <div>
              {processSteps.map((item, index) => (
                <div
                  key={item.step}
                  className={
                    index === processSteps.length - 1
                      ? ""
                      : "mb-8 border-b border-white/8 pb-8"
                  }
                >
                  <p className="mb-2 text-[32px] font-bold leading-none text-primary/24">
                    {item.step}
                  </p>
                  <h3 className="site-heading mb-2 text-[15px] font-bold">
                    {item.title}
                  </h3>
                  <p className="site-copy text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="site-section-pad px-4 md:px-8 2xl:px-0">
        <div className="mx-auto max-w-c-1235">
          <p className="mb-4 text-center text-sm font-bold uppercase tracking-[0.24em] text-primary">
            Quick Questions
          </p>
          <h2 className="site-display mx-auto mb-14 max-w-3xl text-center text-4xl md:text-5xl">
            Frequently asked
          </h2>

          <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="site-panel-soft motion-enter motion-surface rounded-[18px] p-8"
              >
                <h3 className="site-heading mb-3 text-regular font-bold">
                  {faq.question}
                </h3>
                <p className="site-copy text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
