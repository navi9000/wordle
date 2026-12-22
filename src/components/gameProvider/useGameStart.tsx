import { useMemo } from "react"
import useGame from "./useGame"

export default function useGameStart() {
  const [, send] = useGame()
  const result = useMemo(
    () => ({
      start: () => send({ type: "START" }),
    }),
    [send],
  )

  return result
}
