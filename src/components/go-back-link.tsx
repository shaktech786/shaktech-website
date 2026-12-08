'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function GoBackLink({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={className}
      onClick={(event) => {
        event.preventDefault()
        window.history.back()
      }}
    >
      <ArrowLeft className="w-5 h-5 mr-2" />
      Go Back
    </Link>
  )
}
