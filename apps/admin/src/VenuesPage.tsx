import { useEffect, useState } from 'react'
import { getList, save, remove, type Venue, type ApiError } from './api'

export default function VenuesPage() {
  const [items, setItems] = useState<Venue[]>()
  const [loadError, setLoadError] = useState('')
  const [editing, setEditing] = useState<Venue | 'new' | null>(null)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [message, setMessage] = useState('')

  function load() {
    getList<Venue>('/venues').then(setItems).catch((e) => setLoadError(e.message))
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
      await save('/venues', editing === 'new' ? undefined : editing?.id, data)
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

  function open(v: Venue | 'new') {
    setEditing(v)
    setError('')
    setFieldErrors({})
    setMessage('')
  }

  async function onDelete(v: Venue) {
    if (!window.confirm(`Удалить площадку «${v.name}»?`)) return
    try {
      await remove('/venues', v.id)
      if (editing !== 'new' && editing?.id === v.id) setEditing(null)
      setError('')
      setFieldErrors({})
      load()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  if (loadError) return <p className="error">{loadError}</p>
  if (!items) return <p>Загрузка…</p>

  const venue = editing === 'new' ? undefined : editing

  return (
    <section>
      <button onClick={() => open('new')}>Добавить</button>
      {message && <p className="ok">{message}</p>}
      {error && <p className="error">{error}</p>}
      {editing && (
        <form key={venue?.id ?? 'new'} onSubmit={submit}>
          <label>
            Название
            <input className={fieldErrors.name ? 'invalid' : ''} name="name" defaultValue={venue?.name} />
            {fieldErrors.name && <span className="field-error">{fieldErrors.name.join(', ')}</span>}
          </label>
          <label>
            Город
            <input className={fieldErrors.city ? 'invalid' : ''} name="city" defaultValue={venue?.city} />
            {fieldErrors.city && <span className="field-error">{fieldErrors.city.join(', ')}</span>}
          </label>
          <label>
            Адрес
            <input className={fieldErrors.address ? 'invalid' : ''} name="address" defaultValue={venue?.address} />
            {fieldErrors.address && <span className="field-error">{fieldErrors.address.join(', ')}</span>}
          </label>
          <label>
            Вместимость
            <input className={fieldErrors.capacity ? 'invalid' : ''} name="capacity" type="number" defaultValue={venue?.capacity} />
            {fieldErrors.capacity && <span className="field-error">{fieldErrors.capacity.join(', ')}</span>}
          </label>
          <div>
            <button type="submit">Сохранить</button>{' '}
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
              <td>
                <button onClick={() => open(v)}>Редактировать</button>{' '}
                <button onClick={() => onDelete(v)}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
