import { useEffect, useState } from 'react'
import { getList, save, remove, SITE_URL, type Concert, type Venue, type Artist, type ApiError } from './api'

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
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [message, setMessage] = useState('')

  function load() {
    getList<Concert>('/concerts').then(setItems).catch((e) => setLoadError(e.message))
  }
  useEffect(() => {
    load()
    getList<Venue>('/venues').then(setVenues).catch((e) => setLoadError(e.message))
    getList<Artist>('/artists').then(setArtists).catch((e) => setLoadError(e.message))
  }, [])

  // Сообщение «Сохранено» само исчезает через 2 секунды
  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => setMessage(''), 2000)
    return () => clearTimeout(t)
  }, [message])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    try {
      await save('/concerts', editing === 'new' ? undefined : editing?.id, data)
      load()
      setEditing(null)
      setError('')
      setFieldErrors({})
      setMessage('Сохранено')
    } catch (err) {
      setError((err as Error).message)
      setFieldErrors((err as ApiError).fields ?? {})
    }
  }

  function open(c: Concert | 'new') {
    setEditing(c)
    setError('')
    setFieldErrors({})
    setMessage('')
  }

  async function onDelete(c: Concert) {
    if (!window.confirm(`Удалить концерт «${c.title}»?`)) return
    try {
      await remove('/concerts', c.id)
      if (editing !== 'new' && editing?.id === c.id) setEditing(null)
      setError('')
      setFieldErrors({})
      load()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  if (loadError) return <p className="error">{loadError}</p>
  if (!items) return <p>Загрузка…</p>

  const concert = editing === 'new' ? undefined : editing

  return (
    <section>
      <button onClick={() => open('new')}>Добавить</button>
      {message && <p className="ok">{message}</p>}
      {error && <p className="error">{error}</p>}
      {editing && (
        <form key={concert?.id ?? 'new'} onSubmit={submit}>
          {/* У названия намеренно нет required: на демо показываем ошибку валидации с сервера */}
          <label>
            Название
            <input className={fieldErrors.title ? 'invalid' : ''} name="title" defaultValue={concert?.title} />
            {fieldErrors.title && <span className="field-error">{fieldErrors.title.join(', ')}</span>}
          </label>
          <label>
            Описание
            <textarea className={fieldErrors.description ? 'invalid' : ''} name="description" defaultValue={concert?.description} />
            {fieldErrors.description && <span className="field-error">{fieldErrors.description.join(', ')}</span>}
          </label>
          <label>
            Дата
            <input className={fieldErrors.date ? 'invalid' : ''} name="date" type="datetime-local" required
              defaultValue={concert ? toLocalInput(concert.date) : ''} />
            {fieldErrors.date && <span className="field-error">{fieldErrors.date.join(', ')}</span>}
          </label>
          <label>
            Цена
            <input className={fieldErrors.price ? 'invalid' : ''} name="price" type="number" defaultValue={concert?.price} />
            {fieldErrors.price && <span className="field-error">{fieldErrors.price.join(', ')}</span>}
          </label>
          <label>
            Площадка
            <select className={fieldErrors.venueId ? 'invalid' : ''} name="venueId" defaultValue={concert?.venueId}>
              {venues.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
            </select>
            {fieldErrors.venueId && <span className="field-error">{fieldErrors.venueId.join(', ')}</span>}
          </label>
          <label>
            Артист
            <select className={fieldErrors.artistId ? 'invalid' : ''} name="artistId" defaultValue={concert?.artistId}>
              {artists.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
            {fieldErrors.artistId && <span className="field-error">{fieldErrors.artistId.join(', ')}</span>}
          </label>
          <div>
            <button type="submit">Сохранить</button>{' '}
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
                <button onClick={() => onDelete(c)}>Удалить</button>{' '}
                <a href={`${SITE_URL}/concerts/${c.id}`} target="_blank">На сайте</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
