import Link from 'next/link'
import { Concert, getJson, formatDate, formatPrice } from '@/lib/api'

export const revalidate = 60

// Пустой список: страницы строятся при первом запросе и дальше кэшируются (ISR)
export function generateStaticParams() {
  return []
}

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const concert = await getJson<Concert>(`/concerts/${id}`)
  return { title: concert.title }
}

export default async function ConcertPage({ params }: Props) {
  const { id } = await params
  const c = await getJson<Concert>(`/concerts/${id}`)
  return (
    <>
      <h1>{c.title}</h1>
      <p className="lead">{formatDate(c.date)} · {formatPrice(c.price)}</p>
      <p>{c.description}</p>
      <div className="card">
        <h2>Где</h2>
        <p><Link href={`/venues/${c.venue.id}`}>{c.venue.name}</Link></p>
        <p>{c.venue.city}, {c.venue.address}</p>
      </div>
      <div className="card">
        <h2>Кто</h2>
        <p><Link href={`/artists/${c.artist.id}`}>{c.artist.name}</Link> · {c.artist.genre}</p>
        <p>{c.artist.bio}</p>
      </div>
    </>
  )
}
