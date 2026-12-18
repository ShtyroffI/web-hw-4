import Link from 'next/link'
import { Concert, formatDate, formatPrice } from '@/lib/api'

// Карточка концерта: главная, страница площадки и страница артиста
export default function ConcertCard({ concert }: { concert: Concert }) {
  return (
    <div className="card">
      <h3><Link href={`/concerts/${concert.id}`}>{concert.title}</Link></h3>
      <div>{formatDate(concert.date)}</div>
      <div>{concert.artist.name}</div>
      <div>{concert.venue.name}, {concert.venue.city}</div>
      <div className="muted">{formatPrice(concert.price)}</div>
    </div>
  )
}
