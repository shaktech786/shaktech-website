import React from "react"
import { ExternalLink } from "lucide-react"
import type { Engagement } from "@/lib/engagements"

const TrackRecord = ({ engagements }: { engagements: Engagement[] }) => (
  <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {engagements.map((engagement) => (
      <li key={engagement.id} className="rounded-xl border border-gray-800 bg-gray-950 p-5">
        <p className="text-sm font-medium text-indigo-400">{engagement.role}</p>
        <p className="mt-1 text-lg font-bold text-white">{engagement.name}</p>
        <p className="mt-2 text-gray-300 leading-relaxed">{engagement.summary}</p>
        {engagement.githubUrl && (
          <a
            href={engagement.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center py-2 font-medium text-indigo-400 hover:text-indigo-300"
          >
            Source on GitHub
            <ExternalLink className="w-4 h-4 ml-2" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </li>
    ))}
  </ul>
)

export default TrackRecord
