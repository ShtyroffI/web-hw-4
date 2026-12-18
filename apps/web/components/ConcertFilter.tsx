'use client'

import { useState } from 'react'
import { Concert } from '@/lib/api'
import ConcertCard from './ConcertCard'

// Фильтр живёт в браузере: список концертов уже приехал с сервера в HTML,
// поэтому фильтруем на месте, без новых запросов к API.
export default function ConcertFilter({ concerts }: { concerts: Concert[] }) {
  const [city, setCity] = useState('')
  const [genre, setGenre] = useState('')

  const cities = [...new Set(concerts.map((c) => c.venue.city))].sort()
  const genres = [...new Set(concerts.map((c) => c.artist.genre))].sort()

  const visible = concerts.filter((c) =>
    (city === '' || c.venue.city === city) && (genre === '' || c.artist.genre === genre)
  )

  return (
    <>
      <div className="filters">
        <label>
          Город{' '}
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">Все</option>
            {cities.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label>
          Жанр{' '}
          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option value="">Все</option>
            {genres.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </label>
      </div>
      {visible.length === 0 && <p>Ничего не найдено</p>}
      <div className="grid">
        {visible.map((c) => <ConcertCard key={c.id} concert={c} />)}
      </div>
    </>
  )
}
