// Показывается, пока сервер грузит главную (например, при первом заходе после ревалидации)
export default function Loading() {
  return (
    <>
      <div className="skeleton skeleton-title" />
      <div className="grid">
        {[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="skeleton skeleton-card" />)}
      </div>
    </>
  )
}
