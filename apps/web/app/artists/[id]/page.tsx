import { Artist, Concert, getJson } from '@/lib/api'
import ConcertCard from '@/components/ConcertCard'

export const revalidate = 60

export function generateStaticParams() {
  return []
}

type Props = { params: Promise<{ id: string }> }

export default async function ArtistPage({ params }: Props) {
  const { id } = await params
  const a = await getJson<Artist & { concerts: Concert[] }>(`/artists/${id}`)
  return (
    <>
      <h1>{a.name}</h1>
      <p className="muted">{a.genre}</p>
      <p>{a.bio}</p>
      <h2>Концерты</h2>
      {a.concerts.length === 0 && <p>Концертов пока нет</p>}
      <div className="grid">
        {a.concerts.map((c) => <ConcertCard key={c.id} concert={c} />)}
      </div>
    </>
  )
}
