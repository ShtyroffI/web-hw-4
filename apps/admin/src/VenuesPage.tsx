import { useEffect, useState } from 'react'
import { getList, save, type Venue } from './api'

export default function VenuesPage() {
  const [items, setItems] = useState<Venue[]>()
  const [loadError, setLoadError] = useState('')
  const [editing, setEditing] = useState<Venue | 'new' | null>(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function load() {
    getList<Venue>('/venues').then(setItems).catch((e) => setLoadError(e.message))
  }
  useEffect(load, [])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    try {
      await save('/venues', editing === 'new' ? undefined : editing?.id, data)
      load()
      setEditing(null)
      setError('')
      setMessage('Сохранено')
    } catch (err) {
      setError((err as Error).message)
    }
  }

  function open(v: Venue | 'new') {
    setEditing(v)
    setError('')
    setMessage('')
  }

  if (loadError) return <p className="error">{loadError}</p>
  if (!items) return <p>Загрузка…</p>

  const venue = editing === 'new' ? undefined : editing

  return (
    <section>
      <button onClick={() => open('new')}>Добавить</button>
      {message && <p className="ok">{message}</p>}
      {editing && (
        <form key={venue?.id ?? 'new'} onSubmit={submit}>
          {error && <p className="error">{error}</p>}
          <label>Название <input name="name" defaultValue={venue?.name} /></label>
          <label>Город <input name="city" defaultValue={venue?.city} /></label>
          <label>Адрес <input name="address" defaultValue={venue?.address} /></label>
          <label>Вместимость <input name="capacity" type="number" defaultValue={venue?.capacity} /></label>
          <div>
            <button type="submit">Сохранить</button>
            <button type="button" onClick={() => setEditing(null)}>Отмена</button>
          </div>
        </form>
      )}
      <table>
        <thead>
          <tr><th>Название</th><th>Город</th><th>Вместимость</th><th></th></tr>
        </thead>
        <tbody>
          {items.map((v) => (
            <tr key={v.id}>
              <td>{v.name}</td>
              <td>{v.city}</td>
              <td>{v.capacity}</td>
              <td><button onClick={() => open(v)}>Редактировать</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
