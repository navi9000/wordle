import { AnimationEventHandler } from "react"
import useGame from "../../shared/game/useGame"

export default function useGridRow({ row }: { row: number }) {
  const [snapshot, send] = useGame()

  const isShaking =
    snapshot.matches("ingame.shaking") &&
    row === snapshot.context.activeLineIndex

  const registerAnimationEnd: AnimationEventHandler = (event) => {
    if (isShaking && event.target === event.currentTarget) {
      send({ type: "INVALID_SUBMISSION_ANIMATION_COMPLETE" })
    }
  }

  return {
    isShaking,
    registerAnimationEnd,
  }
}
