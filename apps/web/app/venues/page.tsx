import Link from 'next/link'
import { Venue, getJson } from '@/lib/api'

export const revalidate = 60

export default async function Venues() {
  const venues = await getJson<Venue[]>('/venues')
  return (
    <>
      <h1>Площадки</h1>
      {venues.length === 0 && <p>Площадок пока нет</p>}
      <div className="grid">
        {venues.map((v) => (
          <div className="card" key={v.id}>
            <h3><Link href={`/venues/${v.id}`}>{v.name}</Link></h3>
            <div>{v.city}, {v.address}</div>
            <div className="muted">Вместимость: {v.capacity}</div>
          </div>
        ))}
      </div>
    </>
  )
}
