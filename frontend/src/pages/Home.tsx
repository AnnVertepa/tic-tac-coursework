import { Link } from 'react-router-dom'

export const Home = () => {
  return (
    <main className="home-page">
      <div className="home-symbols" aria-hidden="true">
        <div className="home-symbol home-symbol-x">
          X
        </div>

        <div className="home-symbol home-symbol-o">
          O
        </div>
      </div>

      <h1>Крестики-нолики</h1>

      <p className="page-subtitle">
        Знакомая игра в новом оформлении
        <br />
        Выберите режим и начните свою партию!
      </p>

      <div className="mode-grid">
        <Link to="/game/ai" className="mode-card">
          <div className="mode-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="6" width="18" height="14" rx="4" />
              <path d="M12 2v4" />
              <circle cx="8" cy="12" r="1" />
              <circle cx="16" cy="12" r="1" />
              <path d="M8 16h8M1 11v4M23 11v4" />
            </svg>
          </div>

          <h2>Против компьютера</h2>

          <p>
            Испытайте свои силы в игре с искусственным интеллектом. Выберите один из трёх уровней сложности
          </p>

          <span className="button-primary">
            Начать игру
          </span>
        </Link>

        <Link to="/game/pvp" className="mode-card">
          <div className="mode-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="7" r="3" />
              <path d="M3 21v-3a6 6 0 0 1 12 0v3" />
              <path d="M16 4a3 3 0 0 1 0 6" />
              <path d="M17 13a5 5 0 0 1 4 5v3" />
            </svg>
          </div>

          <h2>Игра вдвоём</h2>

          <p>
            Сыграйте с другом на одном устройстве, поочерёдно размещая крестики и нолики
          </p>

          <span className="button-primary">
            Начать игру
          </span>
        </Link>
      </div>

      <Link to="/rules" className="text-link">
        Как играть? Правила игры
      </Link>
    </main>
  )
}
