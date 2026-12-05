interface GameStatisticsProps {
  mode: 'ai' | 'pvp'
  xWins: number
  oWins: number
  draws: number
  onReset: () => void
}

export const GameStatistics = ({
  mode,
  xWins,
  oWins,
  draws,
  onReset
}: GameStatisticsProps) => {
  const items = [
    {
      label: mode === 'ai' ? 'Победы' : 'Победы X',
      value: xWins,
      isDraw: false
    },
    {
      label: 'Ничьи',
      value: draws,
      isDraw: true
    },
    {
      label: mode === 'ai' ? 'Поражения' : 'Победы O',
      value: oWins,
      isDraw: false
    }
  ]

  return (
    <section
      className="game-statistics"
      aria-label="Статистика игровых партий"
    >
      <h3 className="statistics-heading">
        Статистика
      </h3>

      <div className="statistics-grid">
        {items.map(item => (
          <div
            key={item.label}
            className="statistics-item"
          >
            <div
              className={
                item.isDraw
                  ? 'statistics-value statistics-value-draw'
                  : 'statistics-value'
              }
            >
              {item.value}
            </div>

            <div className="statistics-label">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="statistics-reset"
        onClick={onReset}
      >
        Сбросить статистику
      </button>
    </section>
  )
}
