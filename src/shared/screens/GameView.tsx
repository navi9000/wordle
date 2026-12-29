import { lazy, Suspense } from "react"
import styles from "./GameView.module.css"
import GameStart from "../../pages/game-start/GameStart"
import WordsExhausted from "../../pages/words-exhausted/WordsExhausted"
import useGameView from "./useGameView"

const GameBoard = lazy(() => import("../../pages/in-game/GameBoard"))
const GameEnd = lazy(() => import("../../pages/game-end/GameEnd"))

const GameView = () => {
  const { isGameStart, isInGame, isGameEnd, isWordsExhausted } = useGameView()

  return (
    <main className={styles.main}>
      {isGameStart && <GameStart />}
      {isWordsExhausted && <WordsExhausted />}
      <Suspense>
        {isInGame && <GameBoard />}
        {isGameEnd && <GameEnd />}
      </Suspense>
    </main>
  )
}

export default GameView
