import { Concert, getJson } from '@/lib/api'
import ConcertFilter from '@/components/ConcertFilter'

export const revalidate = 60

// Страница серверная (ISR): данные грузятся здесь и попадают в HTML.
// Интерактив (фильтр) вынесен в маленький клиентский компонент.
export default async function Home() {
  const concerts = await getJson<Concert[]>('/concerts')
  return (
    <>
      <h1>Концерты</h1>
      {concerts.length === 0 ? <p>Концертов пока нет</p> : <ConcertFilter concerts={concerts} />}
    </>
  )
}
