import { useEffect, useState } from 'react'
import { getList, save, remove, type Artist, type ApiError } from './api'

export default function ArtistsPage() {
  const [items, setItems] = useState<Artist[]>()
  const [loadError, setLoadError] = useState('')
  const [editing, setEditing] = useState<Artist | 'new' | null>(null)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [message, setMessage] = useState('')

  function load() {
    getList<Artist>('/artists').then(setItems).catch((e) => setLoadError(e.message))
  }
  useEffect(load, [])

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
      await save('/artists', editing === 'new' ? undefined : editing?.id, data)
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

  function open(a: Artist | 'new') {
    setEditing(a)
    setError('')
    setFieldErrors({})
    setMessage('')
  }

  async function onDelete(a: Artist) {
    if (!window.confirm(`Удалить артиста «${a.name}»?`)) return
    try {
      await remove('/artists', a.id)
      if (editing !== 'new' && editing?.id === a.id) setEditing(null)
      setError('')
      setFieldErrors({})
      load()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  if (loadError) return <p className="error">{loadError}</p>
  if (!items) return <p>Загрузка…</p>

  const artist = editing === 'new' ? undefined : editing

  return (
    <section>
      <button onClick={() => open('new')}>Добавить</button>
      {message && <p className="ok">{message}</p>}
      {error && <p className="error">{error}</p>}
      {editing && (
        <form key={artist?.id ?? 'new'} onSubmit={submit}>
          <label>
            Имя
            <input className={fieldErrors.name ? 'invalid' : ''} name="name" defaultValue={artist?.name} />
            {fieldErrors.name && <span className="field-error">{fieldErrors.name.join(', ')}</span>}
          </label>
          <label>
            Жанр
            <input className={fieldErrors.genre ? 'invalid' : ''} name="genre" defaultValue={artist?.genre} />
            {fieldErrors.genre && <span className="field-error">{fieldErrors.genre.join(', ')}</span>}
          </label>
          <label>
            О себе
            <textarea className={fieldErrors.bio ? 'invalid' : ''} name="bio" defaultValue={artist?.bio} />
            {fieldErrors.bio && <span className="field-error">{fieldErrors.bio.join(', ')}</span>}
          </label>
          <div>
            <button type="submit">Сохранить</button>{' '}
            <button type="button" onClick={() => setEditing(null)}>Отмена</button>
          </div>
        </form>
      )}
      <table>
        <thead>
          <tr><th>Имя</th><th>Жанр</th><th></th></tr>
        </thead>
        <tbody>
          {items.map((a) => (
            <tr key={a.id}>
              <td>{a.name}</td>
              <td>{a.genre}</td>
              <td>
                <button onClick={() => open(a)}>Редактировать</button>{' '}
                <button onClick={() => onDelete(a)}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
