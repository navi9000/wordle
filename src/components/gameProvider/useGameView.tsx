import { useMemo } from "react"
import useGame from "./useGame"

export default function useGameView() {
  const [{ hasTag }] = useGame()

  const result = useMemo(
    () => ({
      isGameStart: hasTag("idle"),
      isInGame: hasTag("ingame"),
      isGameEnd: hasTag("success") || hasTag("failure"),
    }),
    [hasTag],
  )

  return result
}
