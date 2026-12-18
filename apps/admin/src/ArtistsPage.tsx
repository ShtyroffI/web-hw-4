import { useEffect, useState } from 'react'
import { getList, save, type Artist } from './api'

export default function ArtistsPage() {
  const [items, setItems] = useState<Artist[]>()
  const [loadError, setLoadError] = useState('')
  const [editing, setEditing] = useState<Artist | 'new' | null>(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function load() {
    getList<Artist>('/artists').then(setItems).catch((e) => setLoadError(e.message))
  }
  useEffect(load, [])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    try {
      await save('/artists', editing === 'new' ? undefined : editing?.id, data)
      load()
      setEditing(null)
      setError('')
      setMessage('Сохранено')
    } catch (err) {
      setError((err as Error).message)
    }
  }

  function open(v: Artist | 'new') {
    setEditing(v)
    setError('')
    setMessage('')
  }

  if (loadError) return <p className="error">{loadError}</p>
  if (!items) return <p>Загрузка…</p>

  const artist = editing === 'new' ? undefined : editing

  return (
    <section>
      <button onClick={() => open('new')}>Добавить</button>
      {message && <p className="ok">{message}</p>}
      {editing && (
        <form key={artist?.id ?? 'new'} onSubmit={submit}>
          {error && <p className="error">{error}</p>}
          <label>Имя <input name="name" defaultValue={artist?.name} /></label>
          <label>Жанр <input name="genre" defaultValue={artist?.genre} /></label>
          <label>О себе <textarea name="bio" defaultValue={artist?.bio} /></label>
          <div>
            <button type="submit">Сохранить</button>
            <button type="button" onClick={() => setEditing(null)}>Отмена</button>
          </div>
        </form>
      )}
      <table>
        <thead>
          <tr><th>Имя</th><th>Жанр</th><th></th></tr>
        </thead>
        <tbody>
          {items.map((v) => (
            <tr key={v.id}>
              <td>{v.name}</td>
              <td>{v.genre}</td>
              <td><button onClick={() => open(v)}>Редактировать</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
