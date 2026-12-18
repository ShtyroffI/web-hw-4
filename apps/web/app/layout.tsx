import Link from 'next/link'
import './globals.css'

export const metadata = { title: 'Афиша концертов' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <header>
          <div className="container">
            <Link href="/" className="logo">Афиша концертов</Link>
            <Link href="/">Концерты</Link>
            <Link href="/venues">Площадки</Link>
            <Link href="/artists">Артисты</Link>
          </div>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  )
}
