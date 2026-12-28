import React from "react"
import type { Engagement } from "@/lib/engagements"

const TrackRecord = ({ engagements }: { engagements: Engagement[] }) => (
  <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {engagements.map((engagement) => (
      <li key={engagement.id} className="rounded-xl border border-gray-800 bg-gray-950 p-5">
        <p className="text-sm font-medium text-indigo-400">{engagement.role}</p>
        <p className="mt-1 text-lg font-bold text-white">{engagement.name}</p>
        <p className="mt-2 text-gray-300 leading-relaxed">{engagement.summary}</p>
      </li>
    ))}
  </ul>
)

export default TrackRecord
