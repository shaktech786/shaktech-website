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
  "Software in Five Levels: Mockup to Enterprise",
  "Five levels of software build: mockup, proof of concept, MVP, product and enterprise. Start where you are, at a set price and delivery time, and pay in stages as you grow. Small jobs are $1,500.",
  "/offers"
)

const smallJob = {
  id: "small-job",
  name: "Small job",
  price: "$1,500",
  amount: 1500,
  description:
    "For founders and small businesses paying out of their own pocket. Up to six hours of work on one thing that moves you forward, delivered within five business days of kickoff.",
  options: [
    "A fix or small addition in an app you already have",
    "One manual task automated, or two tools connected",
    "A written build plan: what to build first, how, and what it will cost",
  ],
}

const stages = [
  { name: "Mockup", price: "$5,000", result: "A clickable app to show people" },
  { name: "Proof of concept", price: "$5,000", result: "The same screens, working for real" },
  { name: "MVP, first half", price: "$7,500", result: "Working software to try as it grows" },
  { name: "MVP, second half", price: "$7,500", result: "A product you can charge for" },
]

const levels = [
  {
    id: "mockup",
    name: "Mockup",
    problem: "“I want to show people the idea first.”",
    price: "$5,000",
    amount: 5000,
    delivery: "Delivered in 24 hours",
    description:
      "Your product as a clickable app on a live link, filled with sample data. Enough to put in front of investors, customers or your team.",
    includes: [
      "Landing page, dashboard and the main screens",
      "Clickable on a live URL, on phone and desktop",
      "Sample data, so it works the moment you open it",
      "The same screens carry into every later level",
    ],
  },
  {
    id: "proof-of-concept",
    name: "Proof of concept",
    problem: "“I want to see it working for real.”",
    price: "$10,000",
    amount: 10000,
    delivery: "Delivered in 24 hours",
    description:
      "The mockup made real: the same screens running on a real database, with real sign-in and the one outside connection your idea depends on.",
    includes: [
      "A real database behind the screens",
      "Sign-in with email and password or Google",
      "One working connection to an outside service",
      "Access limited to the people you choose",
    ],
  },
  {
    id: "mvp",
    name: "MVP",
    problem: "“I’m ready for my first paying users.”",
    price: "$25,000",
    amount: 25000,
    delivery: "Delivered in 4 weeks",
    description:
      "A first version you can charge for. Everything in the proof of concept, plus what a product needs to take money and stay up.",
    includes: [
      "Payments through Stripe",
      "Email, file uploads and scheduled jobs",
      "Error tracking, so I hear about an issue first and fix it fast",
      "Automated tests on every change",
    ],
  },
  {
    id: "product",
    name: "Product",
    problem: "“It is turning into a real business.”",
    price: "From $50,000",
    delivery: "Scoped individually",
    description:
      "What a product needs once whole teams depend on it: accounts for organizations, recurring billing and the tools to run it day to day.",
    includes: [
      "Organizations, teams and invites",
      "Subscriptions and a customer billing portal",
      "An admin panel for your own staff",
      "End-to-end tests and a deployment you control",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    problem: "“We’re ready to sell to large companies.”",
    price: "Let's talk",
    delivery: "Scoped individually",
    description:
      "The controls a large customer's security, procurement and IT teams ask for before they sign.",
    includes: [
      "Single sign-on, user provisioning and multi-factor sign-in",
      "A tamper-proof audit log and per-customer data isolation",
      "A public API with keys, docs and signed webhooks",
      "Monitoring, backups with tested restores and incident runbooks",
    ],
  },
]

const steps = [
  {
    title: "Pick your level",
    description: "Send a few lines about where you are. Most people start at level 1 or 2.",
  },
  {
    title: "Confirm the fit",
    description:
      "A free 30-minute call. We confirm the level fits the job before you pay anything.",
  },
  {
    title: "Get it on the date",
    description:
      "You get a written scope with a kickoff date. The delivery time counts from kickoff.",
  },
  {
    title: "Move up when you are ready",
    description:
      "Each level is built on the one before it, so going up a level adds to what you have. Move up within six months and you pay only the difference in price.",
  },
]

const structuredData = pageGraph(
  "Five levels",
  "/offers",
  [smallJob, ...levels].map((level) => ({
    "@type": "Service",
    "name": level.name,
    "description": level.description,
    "serviceType": "Custom software development",
    "provider": organizationRef,
    "areaServed": "US",
    "url": `${siteUrl}/offers#${level.id}`,
    ...(level.amount && {
      "offers": { "@type": "Offer", "price": level.amount, "priceCurrency": "USD" },
    }),
  }))
)

const OffersPage = () => (
  <main className="min-h-screen bg-gray-900">
    <StructuredData data={structuredData} />
    <section className="pt-12 pb-10 sm:pt-20 sm:pb-14 bg-gradient-to-br from-gray-900 via-gray-950 to-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
          Five levels.
          <span className="block text-indigo-400">Start where you are.</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
          ShakTech Labs builds every product in the same five steps, from a clickable mockup in 24
          hours to software a Fortune 500 buyer can approve. Buy the level you need now and move
          up later.
        </p>
      </div>
    </section>

    <section className="pt-12 sm:pt-16 bg-gray-900" aria-labelledby="small-job-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          id={smallJob.id}
          className="scroll-mt-24 grid gap-8 rounded-xl border border-indigo-600 bg-indigo-950/40 p-6 sm:p-8 lg:grid-cols-2"
        >
          <div>
            <p className="text-sm font-medium text-indigo-300">Starting small?</p>
            <h2 id="small-job-heading" className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              {smallJob.name}
            </h2>
            <p className="mt-4 text-3xl font-bold text-indigo-400">{smallJob.price}</p>
            <p className="mt-1 text-sm text-gray-300">One payment before kickoff</p>
            <p className="mt-4 text-gray-200 leading-relaxed">{smallJob.description}</p>
          </div>
          <div className="flex flex-col">
            <p className="font-medium text-white">Pick one:</p>
            <ul className="mt-4 space-y-3">
              {smallJob.options.map((option) => (
                <li key={option} className="flex items-start gap-2 text-gray-200">
                  <CheckCircle className="w-4 h-4 text-indigo-400 mt-1 flex-shrink-0" aria-hidden="true" />
                  <span>{option}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 mb-6 text-sm text-gray-300 leading-relaxed">
              We agree in writing what finished looks like before you pay. If the job turns out to
              be bigger than six hours, I stop there and hand over the work so far with written
              findings, at no extra charge. I take one small job at a time.
            </p>
            <Button variant="outline" size="lg" className="mt-auto w-full group" asChild>
              <Link href="/contact">
                Ask about a small job
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>

    <section className="py-12 sm:py-16 bg-gray-900" aria-labelledby="levels-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="levels-heading" className="sr-only">The five levels</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {levels.map((level, index) => (
            <div
              key={level.id}
              id={level.id}
              className="scroll-mt-24 flex flex-col rounded-xl border border-gray-700 bg-gray-900 p-6 sm:p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
                Level {index + 1}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-white">{level.name}</h3>
              <p className="mt-3 font-medium text-indigo-300">{level.problem}</p>
              <p className="mt-4 text-3xl font-bold text-indigo-400">{level.price}</p>
              <p className="mt-1 text-sm text-gray-400">{level.delivery}</p>
              <p className="mt-4 text-gray-300 leading-relaxed">{level.description}</p>
              <ul className="mt-6 mb-8 space-y-3">
                {level.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" size="lg" className="mt-auto w-full group" asChild>
                <Link href="/contact">
                  Start at level {index + 1}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          ))}

          <div className="flex flex-col rounded-xl border border-gray-800 bg-gray-950 p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white">Already have an app?</h3>
            <p className="mt-4 text-gray-300 leading-relaxed">
              A small fix fits a{" "}
              <a href="#small-job" className="text-indigo-400 underline hover:text-indigo-300">$1,500 small job</a>.
              Taking over existing software, or an engineer on your team month to month, is
              scoped individually. Retainers start at $15,000 a month.
            </p>
            <Link
              href="/pricing"
              className="mt-auto inline-flex items-center py-2 text-sm font-medium text-indigo-400 hover:text-indigo-300"
            >
              See pricing
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>

    <section id="stages" className="scroll-mt-24 pt-12 sm:pt-16 bg-gray-950" aria-labelledby="stages-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="stages-heading" className="text-3xl font-bold text-white">Pay for an MVP in four stages</h2>
        <p className="mt-4 max-w-3xl text-gray-300 leading-relaxed">
          The price stays $25,000. You pay for each stage before it starts, and the next one
          starts when you are ready. You can stop after any stage and keep everything you have
          paid for.
        </p>
        <ol className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stages.map((stage) => (
            <li key={stage.name} className="rounded-xl border border-gray-800 bg-gray-900 p-6">
              <h3 className="text-lg font-semibold text-white">{stage.name}</h3>
              <p data-stage-price className="mt-2 text-2xl font-bold text-indigo-400">{stage.price}</p>
              <p className="mt-2 text-gray-300 leading-relaxed">{stage.result}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-gray-400">
          Delivery times pause between stages. Larger products are paid in stages too, set out in
          the written scope.
        </p>
      </div>
    </section>

    <section className="py-12 sm:py-16 bg-gray-950" aria-labelledby="how-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="how-heading" className="text-3xl font-bold text-white">How it works</h2>
        <ol className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-gray-800 bg-gray-900 p-6">
              <p className="text-sm font-semibold text-indigo-400">Step {index + 1}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-gray-300 leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section id="referrals" className="scroll-mt-24 py-12 sm:py-16 bg-gray-900" aria-labelledby="referrals-heading">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-indigo-600 bg-indigo-950/40 p-6 sm:p-8">
          <p className="text-sm font-medium text-indigo-300">Know someone with an idea to build?</p>
          <h2 id="referrals-heading" className="mt-1 text-2xl sm:text-3xl font-bold text-white">
            Introduce them and earn 10%
          </h2>
          <p className="mt-4 text-gray-200 leading-relaxed">
            If someone you introduce signs with ShakTech Labs, you are paid 10% of the fee for
            their first project, as each of their payments clears. An email introduction is all it takes.
          </p>
          <a
            href="mailto:hi@shak-tech.com?subject=Introduction"
            className="mt-6 inline-flex items-center py-2 font-medium text-indigo-300 hover:text-indigo-200"
          >
            hi@shak-tech.com
            <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-20 bg-gray-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Want help choosing a level?</h2>
        <p className="text-lg text-gray-300 mb-8">
          Send a few lines about your idea, or book a call. I reply within one business day.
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

export default OffersPage
