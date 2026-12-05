type Difficulty = 'easy' | 'medium' | 'hard'

interface GameControlsProps {
  difficulty: Difficulty
  onDifficultyChange: (difficulty: Difficulty) => void
  onNewGame: () => void
  onSurrender: () => void
  canSurrender: boolean
  showDifficulty?: boolean
}

export const GameControls = ({
  difficulty,
  onDifficultyChange,
  onNewGame,
  onSurrender,
  canSurrender,
  showDifficulty = true
}: GameControlsProps) => {
  return (
    <div className="game-controls">
      {showDifficulty && (
        <div className="difficulty-control">
          <label htmlFor="difficulty">
            Сложность ИИ:
          </label>

          <select
            id="difficulty"
            value={difficulty}
            onChange={event =>
              onDifficultyChange(event.target.value as Difficulty)
            }
          >
            <option value="easy">Лёгкая</option>
            <option value="medium">Средняя</option>
            <option value="hard">Сложная</option>
          </select>
        </div>
      )}

      <div className="game-actions">
        <button
          type="button"
          className="button-primary"
          onClick={onNewGame}
        >
          Новая игра
        </button>

        <button
          type="button"
          className="button-secondary"
          onClick={onSurrender}
          disabled={!canSurrender}
        >
          Сдаться
        </button>
      </div>
    </div>
  )
}
