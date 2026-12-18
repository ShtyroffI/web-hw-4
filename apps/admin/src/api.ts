export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api'
export const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'http://localhost:3000'

export type Venue = { id: number; name: string; city: string; address: string; capacity: number }
export type Artist = { id: number; name: string; genre: string; bio: string }
export type Concert = {
  id: number
  title: string
  description: string
  date: string
  price: number
  venueId: number
  artistId: number
  venue: Venue
  artist: Artist
}

// Превращает ответ сервера с ошибкой в читаемый текст
async function errorText(res: Response) {
  const body = await res.json().catch(() => null)
  if (!body) return `Ошибка ${res.status}`
  const fields = Object.entries(body.fields ?? {})
    .map(([name, messages]) => `${name} — ${(messages as string[]).join(', ')}`)
    .join('; ')
  return fields ? `${body.error}: ${fields}` : body.error
}

export async function getList<T>(path: string): Promise<T[]> {
  const res = await fetch(API_URL + path)
  if (!res.ok) throw new Error(await errorText(res))
  return res.json()
}

// Без id создаём (POST), с id обновляем (PATCH)
// Ошибка с сервера: обычный Error + поля валидации { поле: [сообщения] },
// чтобы форма могла показать текст под конкретным полем.
export type ApiError = Error & { fields?: Record<string, string[]> }

export async function save(path: string, id: number | undefined, data: object) {
  const res = await fetch(id === undefined ? API_URL + path : `${API_URL}${path}/${id}`, {
    method: id === undefined ? 'POST' : 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    const err = new Error(body?.error ?? `Ошибка ${res.status}`) as ApiError
    err.fields = body?.fields ?? {}
    throw err
  }
}

export async function remove(path: string, id: number) {
  const res = await fetch(`${API_URL}${path}/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error(await errorText(res))
}
