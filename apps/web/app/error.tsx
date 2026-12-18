'use client'

export default function Error({ reset }: { reset: () => void }) {
  return (
    <>
      <p>Не удалось загрузить данные. Сервер недоступен.</p>
      <button onClick={reset}>Попробовать снова</button>
    </>
  )
}
