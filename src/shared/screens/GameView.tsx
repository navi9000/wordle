import { lazy, Suspense } from "react"
import styles from "./GameView.module.css"
import GameStart from "../../pages/game-start/GameStart"
import useGameView from "./useGameView"

const GameBoard = lazy(() => import("../../pages/in-game/GameBoard"))
const GameEnd = lazy(() => import("../../pages/game-end/GameEnd"))

const GameView = () => {
  const { isGameStart, isInGame, isGameEnd } = useGameView()

  return (
    <main className={styles.main}>
      {isGameStart && <GameStart />}
      <Suspense>
        {isInGame && <GameBoard />}
        {isGameEnd && <GameEnd />}
      </Suspense>
    </main>
  )
}

export default GameView
