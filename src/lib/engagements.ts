export interface Engagement {
  id: string
  name: string
  role: string
  summary: string
  githubUrl?: string
}

export interface FeaturedEngagement extends Engagement {
  intro: string
  facts: string[]
  highlights: { title: string; description: string }[]
  techStack: string[]
}

export const featuredEngagement: FeaturedEngagement = {
  id: "supplier-platform",
  name: "Grainger",
  role: "Tech lead · 2025 to present",
  summary:
    "Technical direction for the applications, APIs and event-driven services behind supplier product data. Took an AI-powered data tool from written spec to production in three months and built the team's AI engineering practice.",
  intro:
    "At Grainger I set technical direction for the team that builds the applications, APIs and event-driven services behind supplier product data, and I stay hands-on in the code. Since 2025 I have also led the team's move to AI-assisted engineering, with guardrails that keep people in control.",
  facts: [
    "Spec to production in 3 months",
    "19 architecture decision records",
    "AI code review on 5 repositories",
    "Tracing standards across 7 services",
  ],
  highlights: [
    {
      title: "AI-powered product data tool",
      description:
        "An internal tool where business users submit product lists, track progress and download enriched, matched product data. I wrote the specification, architecture and data contracts, then built most of the application and its machine-learning integration. It launched with restricted access, an off switch for each stage and a phased rollout.",
    },
    {
      title: "Autonomous refactoring agent",
      description:
        "An agent that finds technical debt and dependency risks, opens focused pull requests, validates them and tracks them through review. It runs on a schedule across multiple repositories, with limits on the size of each change, dry-run and shutdown controls, and defenses against instructions hidden in the content it reads.",
    },
    {
      title: "A shared way of working with AI",
      description:
        "Individual experiments became team practice: common instructions and reusable skills that work across several coding assistants, spec-first development, and automated code review that checks each change against its acceptance criteria. Agents cannot start a production deployment without a person approving it.",
    },
    {
      title: "Reliability and releases",
      description:
        "Resolved intermittent service errors by tuning connection timeouts, autoscaling and graceful shutdown. Set logging and tracing standards so one user action can be followed from the interface to background processing. Introduced automated release workflows, semantic versioning and trunk-based delivery with release toggles.",
    },
    {
      title: "Architecture decisions on record",
      description:
        "Introduced the team's practice of recording architecture decisions and wrote 19 of them, covering event-driven processing, shared caching, change-data-capture pipelines, release strategy and cross-service observability.",
    },
    {
      title: "Speaking and writing",
      description:
        "Spoke at Grainger's GTG conference in August 2026 on using AI with everyday engineering tools to understand delivery health. Wrote internal guides on spec-driven development, pairing with AI and leading engineering teams in the AI era.",
    },
  ],
  techStack: ["TypeScript", "NestJS", "React", "Next.js", "PostgreSQL", "Redis", "Kafka", "AWS", "Terraform", "Kubernetes"],
}

export const engagements: Engagement[] = [
  featuredEngagement,
  {
    id: "health-retailer",
    name: "Fortune 500 health retailer",
    role: "Tech lead · Thoughtworks",
    summary:
      "Started a digital accelerator program with a new client. Wrote a custom curriculum of software and team practices for the client's agile teams, and managed three Thoughtworks coaches who taught it through workshops and pair programming.",
  },
  {
    id: "internship-program",
    name: "Thoughtworks internship program",
    role: "Technical trainer · 2022",
    summary:
      "Taught test-driven development, pair programming and trunk-based development to the 2022 DEI internship cohort. All 11 interns earned full-time offers, and the program was commended by the Thoughtworks North America CEO.",
  },
  {
    id: "prison-oversight",
    name: "Prison oversight platform",
    role: "Tech lead · Thoughtworks",
    summary:
      "Complaint Manager, an open-source app that helps a prison oversight committee manage complaints from people in custody. Coached the developers building it in React, Node and PostgreSQL, and guided the committee toward solutions that fit a minimal budget. 94 of the commits in the public repository are mine.",
    githubUrl: "https://github.com/PublicDataWorks/complaint-manager",
  },
  {
    id: "airline",
    name: "Major airline carrier",
    role: "Full-stack developer · Thoughtworks, 2017",
    summary:
      "On the client's first vertical-slice team from inception to go-live. Java Spring and React across three codebases owned by separate teams, plus a Node.js simulator of a partner bank's service for the integration.",
  },
  {
    id: "arity",
    name: "Arity, an Allstate company",
    role: "Senior Software Engineer · 2018 to 2019",
    summary:
      "Built full-stack web applications in Java and React, moved the platform toward Cassandra and Kafka, and worked on the pattern library used across Arity's products.",
  },
  {
    id: "groundbreaker",
    name: "Groundbreaker",
    role: "Lead UI Engineer · 2020",
    summary:
      "A real estate investment management platform on React Hooks and Apollo GraphQL. Introduced React Testing Library for tests and LaunchDarkly for feature toggles.",
  },
]
