import Link from 'next/link'
import { Concert, formatDate, formatPrice } from '@/lib/api'

// Карточка концерта: главная, страница площадки и страница артиста
export default function ConcertCard({ concert }: { concert: Concert }) {
  return (
    <article className="card concert-card">
      <div className="concert-date">{formatDate(concert.date)}</div>
      <h3><Link href={`/concerts/${concert.id}`}>{concert.title}</Link></h3>
      <div>{concert.artist.name}</div>
      <div className="muted">{concert.venue.name}, {concert.venue.city}</div>
      <div className="concert-footer">{formatPrice(concert.price)}</div>
    </article>
  )
}
