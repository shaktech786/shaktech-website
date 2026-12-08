import { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import StructuredData, { pageGraph } from "@/components/structured-data"

export const metadata: Metadata = pageMetadata(
  "Contact: Book a Call or Send a Message",
  "Get in touch with Shakeel Bhamani at ShakTech Labs about investing, a product build, or a partnership. Replies within one business day.",
  "/contact"
)

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <StructuredData data={pageGraph("Contact", "/contact")} />
      {children}
    </>
  )
}
