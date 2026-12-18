import { notFound } from 'next/navigation'

const API_URL = process.env.API_URL ?? 'http://localhost:4000/api'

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

export async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`)
  // 400 приходит на кривой id в адресе (например /concerts/abc): для посетителя это тоже «не найдено»
  if (res.status === 404 || res.status === 400) notFound()
  if (!res.ok) throw new Error(`API ${res.status}`)
  return res.json()
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Moscow',
  }).replace(' г. в ', ', ')
}

export function formatPrice(price: number) {
  return `${price.toLocaleString('ru-RU')} ₽`
}
