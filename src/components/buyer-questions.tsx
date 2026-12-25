import React from "react"

export const buyerQuestions = [
  {
    question: "What if I'm not sure exactly what I need?",
    answer:
      "That is what the first call is for. Most people come with a goal and we work out the spec together. I will help you decide what to build first, and often the right first step is smaller than you expected.",
  },
  {
    question: "How do I know the software will hold up?",
    answer:
      "Every change has to pass type-check, lint and automated tests, then a review, before it ships, and I make the architecture and release calls myself. It is the standard I have held on enterprise teams for over ten years. Prelive has run in production this way through 370+ releases.",
  },
  {
    question: "What happens if you are unavailable?",
    answer:
      "You stay in control. You own the source code, the infrastructure and the docs, and the test suite records how the product is meant to behave, so any engineer can pick it up.",
  },
  {
    question: "How long does a build take?",
    answer:
      "It depends on scope, and the timeline is in the written scope before you commit to anything. As a reference point, Tack, an issue tracker for AI coding agents with a web app and a command-line tool, was built in under four weeks.",
  },
  {
    question: "Can I check your claims?",
    answer:
      "Yes. Most products in the portfolio link to a live URL, a public repository or a published package. I will walk you through the private ones on a call.",
  },
]

const BuyerQuestions = () => (
  <section className="py-12 sm:py-16 bg-gray-900" aria-labelledby="buyer-questions-heading">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 id="buyer-questions-heading" className="text-3xl font-bold text-white mb-8">
        What people ask before hiring me
      </h2>
      <dl className="space-y-8">
        {buyerQuestions.map((item) => (
          <div key={item.question}>
            <dt className="text-lg font-semibold text-white">{item.question}</dt>
            <dd className="mt-2 text-gray-300 leading-relaxed">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)

export default BuyerQuestions
