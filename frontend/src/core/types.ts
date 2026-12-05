export type Cell = 'X' | 'O' | null
export type Player = 'X' | 'O'
export type Difficulty = 'easy' | 'medium' | 'hard'
export type Board = Cell[][]
export type GameMode = 'ai' | 'pvp'

export type GameResult = Player | 'draw'

export interface GameStatistics {
  xWins: number
  oWins: number
  draws: number
}
