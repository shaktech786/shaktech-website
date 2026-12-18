import React from "react"
import { pageMetadata } from "@/lib/metadata"
import { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import StructuredData, { organizationRef, pageGraph } from "@/components/structured-data"
import { bookingUrl, siteUrl } from "@/lib/site"
import Footer from "@/components/footer"

export const metadata: Metadata = pageMetadata(
  "AI Enablement for Engineering Teams",
  "Briefings, workshops and pilots that teach engineering leaders and their teams to ship reliable software with AI agents. Leader briefing $7,500, team workshop $25,000.",
  "/enablement"
)

const offers = [
  {
    id: "briefing",
    name: "Leader briefing",
    problem: "“My leaders keep hearing about AI and can't tell what is real.”",
    price: "$7,500",
    amount: 7500,
    terms: "Half a day, up to 12 leaders",
    description:
      "A working session for your engineering leaders. I build and ship a real change with AI agents in front of them, then we work through what it means for your teams.",
    includes: [
      "A live build from spec to shipped change, not slides",
      "What the tools do well and where they fail",
      "Straight answers on security, cost and code quality",
      "A one-page summary of where your teams could start",
    ],
    cta: "Book a briefing",
  },
  {
    id: "workshop",
    name: "Team workshop",
    problem: "“We bought the licences and nothing changed.”",
    price: "$25,000",
    amount: 25000,
    terms: "Two days, one team",
    description:
      "Two days with one engineering team, working in their own codebase instead of a toy example.",
    includes: [
      "Day one: the process, practised on your code",
      "Day two: your team ships real backlog items with it",
      "A starting set of agent instructions and review rules for your repository",
      "A written adoption plan for the next 90 days",
    ],
    cta: "Plan a workshop",
  },
  {
    id: "pilot",
    name: "Team pilot",
    problem: "“We need proof on our own code before we roll it out.”",
    price: "From $60,000",
    terms: "6 to 8 weeks, one team",
    description:
      "I work alongside one team on their real backlog until the process runs without me.",
    includes: [
      "A baseline measured in week one, and the same measures at the end",
      "Agent instructions, quality gates and automated review built into your pipeline",
      "Weekly sessions with the team and a check-in with leadership",
      "A playbook your other teams can follow",
    ],
    cta: "Scope a pilot",
  },
  {
    id: "advisory",
    name: "Advisory",
    problem: "“We are running the rollout ourselves and want someone to call.”",
    price: "$8,000 / month",
    terms: "Month to month",
    description:
      "For leaders running their own rollout who want a second opinion from someone who works this way every day.",
    includes: [
      "Two calls a month",
      "Questions between calls answered within one business day",
      "Review of your plans, tooling choices and playbooks",
      "No long-term contract",
    ],
    cta: "Talk about advisory",
  },
]

const principles = [
  {
    title: "A written spec first",
    description:
      "An agent is only as good as what it is asked for. Every piece of work starts with a written goal and the criteria that decide whether it is done.",
  },
  {
    title: "Small changes",
    description:
      "Work is cut into changes small enough to review properly, so a mistake is cheap to catch and cheap to undo.",
  },
  {
    title: "Checks on everything",
    description:
      "Type-check, lint and automated tests run on every change an agent writes. A change that fails a check does not ship.",
  },
  {
    title: "People decide",
    description:
      "Your engineers keep the architecture, the review and the release call. The agents take the repetitive work off them.",
  },
]

const proof = [
  {
    title: "A studio run this way",
    description:
      "Every product in the portfolio was built by one person with this process. Prelive has run in production through 370+ releases.",
    link: { label: "See the portfolio", href: "/portfolio" },
  },
  {
    title: "An enterprise team",
    description:
      "As tech lead on an enterprise platform I led the team's engineering productivity programme: automated weekly refactoring, code review checked against acceptance criteria, and a spec-driven development playbook adopted company-wide.",
    link: { label: "My background", href: "/about" },
  },
  {
    title: "Tools built for it",
    description:
      "ASIS keeps a codebase healthy without manual cleanup: every change has to pass five validation gates before it is committed, and a failed gate rolls the change back.",
    link: { label: "See ASIS", href: "/portfolio#asis" },
  },
]

const faqs = [
  {
    question: "We already pay for AI coding tools. Why would we need this?",
    answer:
      "Licences are the easy part. What changes delivery is the process around the tools: how work is specified, how big each change is, and what has to pass before it ships. That process is what I teach.",
  },
  {
    question: "Which tools do you work with?",
    answer:
      "The ones your company has already approved. The process does not depend on a vendor. If you have not chosen a tool yet, the briefing covers how to choose.",
  },
  {
    question: "Do you need access to our code?",
    answer:
      "Not for the briefing. The workshop and the pilot happen in your repositories, on your accounts, under your NDA and your access rules.",
  },
  {
    question: "How will we know it worked?",
    answer:
      "The pilot starts by agreeing what to measure, such as how long a change takes to reach production and how often one has to be fixed afterwards. We measure it in week one and again at the end, and you get both numbers.",
  },
  {
    question: "Can you train our whole engineering organization?",
    answer:
      "Start with one team. The pilot ends with a playbook written for your codebase, and advisory covers the rollout to the rest.",
  },
]

const structuredData = pageGraph("AI enablement", "/enablement", [
  ...offers.map((offer) => ({
    "@type": "Service",
    "name": offer.name,
    "description": offer.description,
    "serviceType": "AI enablement for software engineering teams",
    "provider": organizationRef,
    "areaServed": "US",
    "url": `${siteUrl}/enablement#${offer.id}`,
    ...(offer.amount && {
      "offers": { "@type": "Offer", "price": offer.amount, "priceCurrency": "USD" },
    }),
  })),
  {
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": { "@type": "Answer", "text": faq.answer },
    })),
  },
])

const EnablementPage = () => (
  <main className="min-h-screen bg-gray-900">
    <StructuredData data={structuredData} />
    <section className="pt-12 pb-10 sm:pt-20 sm:pb-14 bg-gradient-to-br from-gray-900 via-gray-950 to-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
          AI for your engineering team,
          <span className="block text-indigo-400">taught by someone who ships with it</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
          Most teams have the tools and little to show for them. I teach engineering leaders and
          their teams the process that makes AI agents produce software you can trust. It is the
          same process ShakTech Labs runs on.
        </p>
      </div>
    </section>

    <section className="py-12 sm:py-16 bg-gray-900" aria-labelledby="offers-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="offers-heading" className="text-3xl font-bold text-white">Four ways to start</h2>
        <p className="mt-2 mb-8 text-gray-300">
          Every engagement starts with a free 30-minute call and a written scope.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offers.map((offer) => (
            <div
              key={offer.id}
              id={offer.id}
              className="scroll-mt-24 flex flex-col rounded-xl border border-gray-700 bg-gray-900 p-6 sm:p-8"
            >
              <h3 className="text-2xl font-bold text-white">{offer.name}</h3>
              <p className="mt-3 font-medium text-indigo-300">{offer.problem}</p>
              <p className="mt-4 text-3xl font-bold text-indigo-400">{offer.price}</p>
              <p className="mt-1 text-sm text-gray-400">{offer.terms}</p>
              <p className="mt-4 text-gray-300 leading-relaxed">{offer.description}</p>
              <ul className="mt-6 mb-8 space-y-3">
                {offer.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" size="lg" className="mt-auto w-full group" asChild>
                <Link href="/contact">
                  {offer.cta}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-12 sm:py-16 bg-gray-950" aria-labelledby="process-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="process-heading" className="text-3xl font-bold text-white">What your team learns</h2>
        <p className="mt-2 text-gray-300 max-w-2xl">
          The tools change every few months. These four habits are what make any of them safe to
          rely on.
        </p>
        <ol className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {principles.map((principle, index) => (
            <li key={principle.title} className="rounded-xl border border-gray-800 bg-gray-900 p-6">
              <p className="text-sm font-semibold text-indigo-400">{index + 1}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{principle.title}</h3>
              <p className="mt-2 text-gray-300 leading-relaxed">{principle.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="py-12 sm:py-16 bg-gray-900" aria-labelledby="proof-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="proof-heading" className="text-3xl font-bold text-white">Where this comes from</h2>
        <p className="mt-2 text-gray-300">I teach what I use, and you can check it.</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {proof.map((item) => (
            <div key={item.title} className="flex flex-col rounded-xl border border-gray-800 bg-gray-950 p-6">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 mb-4 text-gray-300 leading-relaxed">{item.description}</p>
              <Link
                href={item.link.href}
                className="mt-auto inline-flex items-center py-2 text-sm font-medium text-indigo-400 hover:text-indigo-300"
              >
                {item.link.label}
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-12 sm:py-16 bg-gray-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-8">What engineering leaders ask</h2>
        <dl className="space-y-8">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <dt className="text-lg font-semibold text-white">{faq.question}</dt>
              <dd className="mt-2 text-gray-300 leading-relaxed">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section className="py-16 sm:py-20 bg-gray-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Not sure where to start?</h2>
        <p className="text-lg text-gray-300 mb-8">
          Send a few lines about your team, or book a call. I reply within one business day.
        </p>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
          <Button variant="cta" size="xl" className="group" asChild>
            <Link href="/contact">
              Get in touch
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </Button>
          <Button variant="outline" size="xl" asChild>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer">Book a call</a>
          </Button>
        </div>
      </div>
    </section>

    <Footer />
  </main>
)

export default EnablementPage
