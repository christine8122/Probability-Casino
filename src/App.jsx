import { useEffect, useState } from 'react'
import Lobby from './pages/Lobby.jsx'
import CoinFlip from './pages/CoinFlip.jsx'
import Dice from './pages/Dice.jsx'
import Cards from './pages/Cards.jsx'
import MontyHall from './pages/MontyHall.jsx'
import Quiz from './pages/Quiz.jsx'
import About from './pages/About.jsx'

export const GAMES = [
  { id: 'coin', name: 'Coin Flip', icon: '🪙', concept: 'Basic probability & the law of large numbers', level: 'Table 1' },
  { id: 'dice', name: 'Double Dice', icon: '🎲', concept: 'Sample spaces & probability distributions', level: 'Table 2' },
  { id: 'cards', name: 'Card Draw', icon: '🃏', concept: '"And" vs. "or" events, with & without replacement', level: 'Table 3' },
  { id: 'monty', name: 'Monty Hall', icon: '🚪', concept: 'Conditional probability', level: 'High Roller Room' },
  { id: 'quiz', name: 'Cash Out Quiz', icon: '🏆', concept: 'Test everything you learned', level: 'The Cashier' },
]

const PAGES = { lobby: Lobby, coin: CoinFlip, dice: Dice, cards: Cards, monty: MontyHall, quiz: Quiz, about: About }

function currentPage() {
  const h = window.location.hash.replace('#', '')
  return PAGES[h] ? h : 'lobby'
}

export default function App() {
  const [page, setPage] = useState(currentPage)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onHash = () => {
      setPage(currentPage())
      setMenuOpen(false)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const Page = PAGES[page]

  return (
    <div className="app">
      <header className="topbar">
        <a href="#lobby" className="brand">
          <span className="chip-logo" aria-hidden="true">%</span>
          <span>The Probability <em>Casino</em></span>
        </a>
        <button className="menu-btn" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">☰</button>
        <nav className={menuOpen ? 'open' : ''}>
          <a href="#lobby" className={page === 'lobby' ? 'active' : ''}>Lobby</a>
          {GAMES.map(g => (
            <a key={g.id} href={`#${g.id}`} className={page === g.id ? 'active' : ''}>{g.name}</a>
          ))}
          <a href="#about" className={page === 'about' ? 'active' : ''}>About</a>
        </nav>
      </header>
      <main key={page}>
        <Page />
      </main>
      <footer>
        <p>The house always wins, but now you know why. A math final project by Chrissy.</p>
      </footer>
    </div>
  )
}
