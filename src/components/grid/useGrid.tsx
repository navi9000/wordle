import { useMemo } from "react"
import useGame from "../../shared/game/useGame"

export default function useGrid() {
  const [{ context }] = useGame()

  const result = useMemo(
    () => ({
      rowLength: context.word.length,
    }),
    [context.word],
  )

  return result
}
