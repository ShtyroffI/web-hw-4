import Link from 'next/link'
import { Artist, getJson } from '@/lib/api'

export const revalidate = 60

export default async function Artists() {
  const artists = await getJson<Artist[]>('/artists')
  return (
    <>
      <h1>Артисты</h1>
      {artists.length === 0 && <p>Артистов пока нет</p>}
      <div className="grid">
        {artists.map((a) => (
          <div className="card" key={a.id}>
            <h3><Link href={`/artists/${a.id}`}>{a.name}</Link></h3>
            <div className="muted">{a.genre}</div>
          </div>
        ))}
      </div>
    </>
  )
}
