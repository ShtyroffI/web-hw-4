import { Concert, getJson } from '@/lib/api'
import ConcertCard from '@/components/ConcertCard'

export const revalidate = 60

export default async function Home() {
  const concerts = await getJson<Concert[]>('/concerts')
  return (
    <>
      <h1>Концерты</h1>
      {concerts.length === 0 && <p>Концертов пока нет</p>}
      {concerts.map((c) => <ConcertCard key={c.id} concert={c} />)}
    </>
  )
}
