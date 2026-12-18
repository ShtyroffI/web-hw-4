import { useState } from 'react'
import { SITE_URL } from './api'
import ConcertsPage from './ConcertsPage'
import VenuesPage from './VenuesPage'
import ArtistsPage from './ArtistsPage'

const tabs = ['Концерты', 'Площадки', 'Артисты']

export default function App() {
  const [tab, setTab] = useState(0)

  return (
    <div className="app">
      <header>
        <h1>Бэкофис афиши</h1>
        <a href={SITE_URL} target="_blank">Открыть сайт</a>
      </header>
      <nav>
        {tabs.map((name, i) => (
          <button key={name} className={i === tab ? 'active' : ''} onClick={() => setTab(i)}>
            {name}
          </button>
        ))}
      </nav>
      {tab === 0 && <ConcertsPage />}
      {tab === 1 && <VenuesPage />}
      {tab === 2 && <ArtistsPage />}
    </div>
  )
}
