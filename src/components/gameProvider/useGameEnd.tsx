import { useMemo } from "react"
import useGame from "./useGame"

export default function useGameEnd() {
  const [{ hasTag }, send] = useGame()

  const result = useMemo(
    () => ({
      restart: () => send({ type: "RESTART" }),
      gameResult: hasTag("success")
        ? "You won"
        : hasTag("failure")
          ? "You lost"
          : "",
    }),
    [hasTag, send],
  )

  return result
}
