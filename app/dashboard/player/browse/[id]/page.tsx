import { notFound } from "next/navigation"
import { CourtDetailsPage } from "@/components/dashboard/player/court-details-page"
import { mockCourts } from "@/lib/mock-data"

interface CourtDetailPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return mockCourts.map((court) => ({
    id: court.id,
  }))
}

export default async function CourtDetailPage({ params }: CourtDetailPageProps) {
  const { id } = await params
  const court = mockCourts.find((c) => c.id === id)

  if (!court) {
    notFound()
  }

  return <CourtDetailsPage court={court} />
}
