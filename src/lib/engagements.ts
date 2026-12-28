export interface Engagement {
  id: string
  name: string
  role: string
  summary: string
}

export const engagements: Engagement[] = [
  {
    id: "supplier-platform",
    name: "Enterprise supplier content platform",
    role: "Tech lead · 2025 to present",
    summary:
      "Joined as a Thoughtworks consultant and was hired by the client a year later as Staff Software Engineer. Led the team's engineering productivity program, including a spec-driven development playbook adopted company-wide.",
  },
  {
    id: "health-retailer",
    name: "Fortune 500 health retailer",
    role: "Tech lead · Thoughtworks",
    summary: "Led the engineering team on the retailer's digital accelerator.",
  },
  {
    id: "internship-program",
    name: "Thoughtworks internship program",
    role: "Tech lead · 2022",
    summary: "Led the 2022 DEI internship program. All 11 interns earned full-time offers.",
  },
  {
    id: "prison-oversight",
    name: "Prison oversight platform",
    role: "Tech lead · Thoughtworks",
    summary: "Led the engineering team on a social-impact platform for prison oversight.",
  },
  {
    id: "arity",
    name: "Arity, an Allstate company",
    role: "Senior Software Engineer",
    summary: "Built Java and React platforms on Kafka and Cassandra.",
  },
  {
    id: "groundbreaker",
    name: "Groundbreaker",
    role: "Lead UI Engineer",
    summary: "Introduced modern React, GraphQL and feature-flag practices.",
  },
]
