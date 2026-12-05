import type {
  GameMode,
  GameResult,
  GameStatistics
} from './types'

const STORAGE_PREFIX = 'tic-tac-coursework-statistics-'

export function createStatistics(): GameStatistics {
  return {
    xWins: 0,
    oWins: 0,
    draws: 0
  }
}

export function updateStatistics(
  statistics: GameStatistics,
  result: GameResult
): GameStatistics {
  const updatedStatistics = { ...statistics }

  switch (result) {
  case 'X':
    updatedStatistics.xWins++
    break
  case 'O':
    updatedStatistics.oWins++
    break
  case 'draw':
    updatedStatistics.draws++
    break
  }

  return updatedStatistics
}

function isValidCounter(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isSafeInteger(value) &&
    value >= 0
  )
}

export function loadStatistics(
  mode: GameMode
): GameStatistics {
  try {
    const saved = localStorage.getItem(STORAGE_PREFIX + mode)

    if (!saved) {
      return createStatistics()
    }

    const parsed: unknown = JSON.parse(saved)

    if (typeof parsed !== 'object' || parsed === null) {
      return createStatistics()
    }

    const data = parsed as Record<string, unknown>

    if (
      !isValidCounter(data.xWins) ||
      !isValidCounter(data.oWins) ||
      !isValidCounter(data.draws)
    ) {
      return createStatistics()
    }

    return {
      xWins: data.xWins,
      oWins: data.oWins,
      draws: data.draws
    }
  } catch {
    return createStatistics()
  }
}

export function saveStatistics(
  mode: GameMode,
  statistics: GameStatistics
): void {
  try {
    localStorage.setItem(
      STORAGE_PREFIX + mode,
      JSON.stringify(statistics)
    )
  } catch {
    return
  }
}
