// Показывается, пока сервер грузит страницу концерта
export default function Loading() {
  return (
    <>
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-card" />
      <div className="skeleton skeleton-card" />
    </>
  )
}
