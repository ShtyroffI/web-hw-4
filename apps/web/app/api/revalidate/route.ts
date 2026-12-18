import { revalidatePath } from 'next/cache'

// API дёргает этот адрес после каждого создания/изменения данных.
// Сбрасываем кэш всех страниц сразу ('/' + 'layout'), так проще, чем искать нужные.
export async function POST(request: Request) {
  if (request.headers.get('x-revalidate-secret') !== process.env.REVALIDATE_SECRET) {
    return Response.json({ error: 'Неверный секрет' }, { status: 401 })
  }
  revalidatePath('/', 'layout')
  return Response.json({ revalidated: true })
}
