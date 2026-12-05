import { useState } from 'react'

import {
  GameBoard,
  GameControls,
  GameStatistics
} from '@my-app/ui-library'
import { Link } from 'react-router-dom'

import { getAiMove } from '../core/ai'
import {
  createBoard,
  makeMove,
  checkWinner,
  isDraw,
  getWinningLine
} from '../core/gameLogic'
import {
  createStatistics,
  loadStatistics,
  saveStatistics,
  updateStatistics
} from '../core/statistics'

import type {
  Board,
  Difficulty,
  GameMode,
  GameResult,
  Player
} from '../core/types'

interface GameProps {
  mode: GameMode
}

export const Game = ({ mode }: GameProps) => {
  const [board, setBoard] = useState<Board>(createBoard)
  const [difficulty, setDifficulty] = useState<Difficulty>('easy')
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X')
  const [surrenderedPlayer, setSurrenderedPlayer] =
    useState<Player | null>(null)

  const [statistics, setStatistics] = useState(
    () => loadStatistics(mode)
  )

  const winner = checkWinner(board)
  const draw = isDraw(board)

  const gameOver =
    winner !== null || draw || surrenderedPlayer !== null

  const winningLine = getWinningLine(board)

  const recordResult = (result: GameResult): void => {
    const updatedStatistics = updateStatistics(
      statistics,
      result
    )

    setStatistics(updatedStatistics)
    saveStatistics(mode, updatedStatistics)
  }

  const checkGameResult = (nextBoard: Board): void => {
    const nextWinner = checkWinner(nextBoard)

    if (nextWinner !== null) {
      recordResult(nextWinner)
    } else if (isDraw(nextBoard)) {
      recordResult('draw')
    }
  }

  const handleCellClick = (row: number, col: number): void => {
    if (gameOver) {
      return
    }

    if (mode === 'pvp') {
      const nextBoard = makeMove(board, row, col, currentPlayer)

      if (nextBoard === board) {
        return
      }

      setBoard(nextBoard)
      checkGameResult(nextBoard)

      if (!checkWinner(nextBoard) && !isDraw(nextBoard)) {
        setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
      }

      return
    }

    const playerBoard = makeMove(board, row, col, 'X')

    if (playerBoard === board) {
      return
    }

    if (checkWinner(playerBoard) || isDraw(playerBoard)) {
      setBoard(playerBoard)
      checkGameResult(playerBoard)

      return
    }

    const aiMove = getAiMove(playerBoard, difficulty)

    if (aiMove) {
      const [aiRow, aiCol] = aiMove
      const nextBoard = makeMove(playerBoard, aiRow, aiCol, 'O')

      setBoard(nextBoard)
      checkGameResult(nextBoard)
    } else {
      setBoard(playerBoard)
    }
  }

  const handleNewGame = (): void => {
    setBoard(createBoard())
    setCurrentPlayer('X')
    setSurrenderedPlayer(null)
  }

  const handleDifficultyChange = (value: Difficulty): void => {
    setDifficulty(value)
    handleNewGame()
  }

  const handleSurrender = (): void => {
    if (!gameOver) {
      const losingPlayer = mode === 'ai' ? 'X' : currentPlayer
      const winningPlayer = losingPlayer === 'X' ? 'O' : 'X'

      setSurrenderedPlayer(losingPlayer)
      recordResult(winningPlayer)
    }
  }

  const handleResetStatistics = (): void => {
    const emptyStatistics = createStatistics()

    setStatistics(emptyStatistics)
    saveStatistics(mode, emptyStatistics)
  }

  const getStatus = (): string => {
    if (surrenderedPlayer !== null) {
      if (mode === 'ai') {
        return 'Ты сдался! Победил компьютер.'
      }

      const winningPlayer =
        surrenderedPlayer === 'X' ? 'O' : 'X'

      return `Игрок ${surrenderedPlayer} сдался! Победил игрок ${winningPlayer}.`
    }

    if (winner !== null) {
      if (mode === 'pvp') {
        return `Победил игрок ${winner}!`
      }

      return winner === 'X'
        ? 'Поздравляем! Ты победил!'
        : 'Победил компьютер!'
    }

    if (draw) {
      return 'Ничья!'
    }

    return mode === 'ai'
      ? 'Твой ход (X)'
      : `Ход игрока ${currentPlayer}`
  }

  return (
    <main className="game-page">
      <div className="game-card">
        <h1>Крестики-нолики</h1>

        <p className="page-subtitle">
          {mode === 'ai'
            ? 'Игра против компьютера'
            : 'Игра вдвоём'}
        </p>

        <GameStatistics
          mode={mode}
          xWins={statistics.xWins}
          oWins={statistics.oWins}
          draws={statistics.draws}
          onReset={handleResetStatistics}
        />

        <h2
          aria-live="polite"
          className={
            gameOver
              ? 'game-status game-status-finished'
              : 'game-status'
          }
        >
          {getStatus()}
        </h2>

        <GameBoard
          board={board}
          onCellClick={handleCellClick}
          disabled={gameOver}
          winningLine={winningLine}
        />

        <GameControls
          difficulty={difficulty}
          onDifficultyChange={handleDifficultyChange}
          onNewGame={handleNewGame}
          onSurrender={handleSurrender}
          canSurrender={!gameOver}
          showDifficulty={mode === 'ai'}
        />
      </div>

      <p className="game-back">
        <Link to="/" className="text-link">
          Вернуться в главное меню
        </Link>
      </p>
    </main>
  )
}
