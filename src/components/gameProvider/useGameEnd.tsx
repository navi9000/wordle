import { useMemo } from "react"
import useGame from "./useGame"

export default function useGameEnd() {
  const [context, send] = useGame()

  const result = useMemo(
    () => ({
      restart: () => send({ type: "RESTART" }),
      gameResult: context.hasTag("success")
        ? "You won"
        : context.hasTag("failure")
          ? "You lost"
          : "",
      isSuccess: context.hasTag("success"),
    }),
    [context, send],
  )

  return result
}
