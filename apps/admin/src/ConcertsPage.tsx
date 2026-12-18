import { useEffect, useState } from 'react'
import { getList, save, SITE_URL, type Concert, type Venue, type Artist } from './api'

// ISO (UTC) -> "YYYY-MM-DDTHH:mm" в локальном времени, как ждёт datetime-local
function toLocalInput(iso: string) {
  const d = new Date(iso)
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 16)
}

export default function ConcertsPage() {
  const [items, setItems] = useState<Concert[]>()
  const [venues, setVenues] = useState<Venue[]>([])
  const [artists, setArtists] = useState<Artist[]>([])
  const [loadError, setLoadError] = useState('')
  const [editing, setEditing] = useState<Concert | 'new' | null>(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function load() {
    getList<Concert>('/concerts').then(setItems).catch((e) => setLoadError(e.message))
  }
  useEffect(() => {
    load()
    getList<Venue>('/venues').then(setVenues).catch((e) => setLoadError(e.message))
    getList<Artist>('/artists').then(setArtists).catch((e) => setLoadError(e.message))
  }, [])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    try {
      await save('/concerts', editing === 'new' ? undefined : editing?.id, data)
      load()
      setEditing(null)
      setError('')
      setMessage('Сохранено')
    } catch (err) {
      setError((err as Error).message)
    }
  }

  function open(c: Concert | 'new') {
    setEditing(c)
    setError('')
    setMessage('')
  }

  if (loadError) return <p className="error">{loadError}</p>
  if (!items) return <p>Загрузка…</p>

  const concert = editing === 'new' ? undefined : editing

  return (
    <section>
      <button onClick={() => open('new')}>Добавить</button>
      {message && <p className="ok">{message}</p>}
      {editing && (
        <form key={concert?.id ?? 'new'} onSubmit={submit}>
          {error && <p className="error">{error}</p>}
          {/* У названия намеренно нет required: на демо показываем ошибку валидации с сервера */}
          <label>Название <input name="title" defaultValue={concert?.title} /></label>
          <label>Описание <textarea name="description" defaultValue={concert?.description} /></label>
          <label>
            Дата
            <input name="date" type="datetime-local" required
              defaultValue={concert ? toLocalInput(concert.date) : ''} />
          </label>
          <label>Цена <input name="price" type="number" defaultValue={concert?.price} /></label>
          <label>
            Площадка
            <select name="venueId" defaultValue={concert?.venueId}>
              {venues.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
            </select>
          </label>
          <label>
            Артист
            <select name="artistId" defaultValue={concert?.artistId}>
              {artists.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </label>
          <div>
            <button type="submit">Сохранить</button>
            <button type="button" onClick={() => setEditing(null)}>Отмена</button>
          </div>
        </form>
      )}
      <table>
        <thead>
          <tr><th>Название</th><th>Дата</th><th>Артист</th><th>Площадка</th><th>Цена</th><th></th></tr>
        </thead>
        <tbody>
          {items.map((c) => (
            <tr key={c.id}>
              <td>{c.title}</td>
              <td>{new Date(c.date).toLocaleString('ru-RU')}</td>
              <td>{c.artist.name}</td>
              <td>{c.venue.name}</td>
              <td>{c.price} ₽</td>
              <td>
                <button onClick={() => open(c)}>Редактировать</button>{' '}
                <a href={`${SITE_URL}/concerts/${c.id}`} target="_blank">На сайте</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
