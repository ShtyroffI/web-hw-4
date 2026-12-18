import { Venue, Concert, getJson } from '@/lib/api'
import ConcertCard from '@/components/ConcertCard'

export const revalidate = 60

export function generateStaticParams() {
  return []
}

type Props = { params: Promise<{ id: string }> }

export default async function VenuePage({ params }: Props) {
  const { id } = await params
  const v = await getJson<Venue & { concerts: Concert[] }>(`/venues/${id}`)
  return (
    <>
      <h1>{v.name}</h1>
      <p>{v.city}, {v.address}</p>
      <p className="muted">Вместимость: {v.capacity}</p>
      <h2>Концерты</h2>
      {v.concerts.length === 0 && <p>Концертов пока нет</p>}
      <div className="grid">
        {v.concerts.map((c) => <ConcertCard key={c.id} concert={c} />)}
      </div>
    </>
  )
}
