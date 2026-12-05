type Cell = 'X' | 'O' | null
type Position = [number, number]

interface GameBoardProps {
  board: Cell[][]
  onCellClick: (row: number, col: number) => void
  disabled?: boolean
  winningLine?: [Position, Position, Position] | null
}

export const GameBoard = ({
  board,
  onCellClick,
  disabled = false,
  winningLine = null
}: GameBoardProps) => {
  const isWinningCell = (row: number, col: number): boolean => {
    return winningLine?.some(
      ([r, c]) => r === row && c === col
    ) ?? false
  }

  return (
    <div
      role="grid"
      aria-label="Игровое поле"
      className="game-board"
    >
      {board.map((line, row) =>
        line.map((cell, col) => {
          const className = [
            'game-cell',
            cell === 'X' ? 'game-cell-x' : '',
            cell === 'O' ? 'game-cell-o' : '',
            isWinningCell(row, col) ? 'game-cell-winning' : ''
          ].filter(Boolean).join(' ')

          return (
            <button
              key={`${row}-${col}`}
              type="button"
              className={className}
              onClick={() => onCellClick(row, col)}
              disabled={disabled || cell !== null}
              aria-label={`Клетка ${row + 1}, ${col + 1}: ${cell ?? 'пусто'}`}
            >
              {cell && (
                <span className="cell-symbol" key={cell}>
                  <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    {cell === 'X' ? (
                      <path d="M9 9L31 31M31 9L9 31" />
                    ) : (
                      <circle cx="20" cy="20" r="13" />
                    )}
                  </svg>

                  <span
                    style={{
                      position: 'absolute',
                      width: '1px',
                      height: '1px',
                      padding: 0,
                      overflow: 'hidden',
                      clipPath: 'inset(50%)',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {cell}
                  </span>
                </span>
              )}
            </button>
          )
        })
      )}
    </div>
  )
}
