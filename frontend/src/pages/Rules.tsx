import { Link } from 'react-router-dom'

const rules = [
  'Игра проходит на квадратном поле размером 3 × 3. Игроки поочерёдно размещают крестики и нолики в свободных клетках. Первым ходит игрок X. Побеждает участник, который первым размещает три одинаковых символа по горизонтали, вертикали или диагонали. Если все клетки заполнены, а выигрышная комбинация отсутствует, партия завершается ничьей'
]

const examples = [
  {
    label: 'Горизонталь',
    winningCells: [0, 1, 2]
  },
  {
    label: 'Вертикаль',
    winningCells: [0, 3, 6]
  },
  {
    label: 'Диагональ',
    winningCells: [0, 4, 8]
  }
]

export const Rules = () => {
  return (
    <main className="rules-page">
      <div className="rules-card">
        <span className="eyebrow">
          КАК ИГРАТЬ
        </span>

        <h1>Правила игры</h1>

        <p className="page-subtitle">
          Простые правила, множество игровых комбинаций
        </p>

        <div className="rules-list">
          {rules.map(rule => (
            <div className="rule-item" key={rule}>
              <p>{rule}</p>
            </div>
          ))}
        </div>

        <h2>Выигрышные комбинации</h2>

        <div className="examples-grid">
          {examples.map(example => (
            <div key={example.label}>
              <div
                className="example-board"
                role="img"
                aria-label={`Выигрышная комбинация: ${example.label}`}
              >
                {Array.from({ length: 9 }, (_, index) => {
                  const isWinning =
                    example.winningCells.includes(index)

                  return (
                    <div
                      key={index}
                      className={
                        isWinning
                          ? 'example-cell example-cell-winning'
                          : 'example-cell'
                      }
                    >
                      {isWinning ? 'X' : ''}
                    </div>
                  )
                })}
              </div>

              <div className="example-label">
                {example.label}
              </div>
            </div>
          ))}
        </div>

        <div className="rules-actions">
          <Link to="/game/ai" className="button-primary">
            Играть против компьютера
          </Link>

          <Link to="/game/pvp" className="button-secondary">
            Играть вдвоём
          </Link>
        </div>
      </div>

      <p className="game-back">
        <Link to="/" className="text-link">
          Вернуться в главное меню
        </Link>
      </p>
    </main>
  )
}
