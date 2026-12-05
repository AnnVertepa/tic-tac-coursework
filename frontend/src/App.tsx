import { Link, NavLink, Route, Routes } from 'react-router-dom'

import { Game } from './pages/Game'
import { Home } from './pages/Home'
import { Rules } from './pages/Rules'

export default function App() {
  return (
    <div className="app">
      <nav className="app-nav">
        <Link to="/" className="app-logo">
          <span className="logo-symbols" aria-hidden="true">
            <span className="logo-x">X</span>
            <span className="logo-o">O</span>
          </span>

          <span>Крестики-нолики</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>
            Главная
          </NavLink>

          <NavLink to="/rules">
            Правила
          </NavLink>
        </div>
      </nav>

      <div className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/game"
            element={<Game key="ai" mode="ai" />}
          />

          <Route
            path="/game/ai"
            element={<Game key="ai" mode="ai" />}
          />

          <Route
            path="/game/pvp"
            element={<Game key="pvp" mode="pvp" />}
          />

          <Route path="/rules" element={<Rules />} />
        </Routes>
      </div>
    </div>
  )
}
