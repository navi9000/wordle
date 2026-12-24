import { useMemo } from "react"
import useGame from "../../shared/game/useGame"

type Props = {
  row: number
  column: number
}

export default function useGridTile({ row, column }: Props) {
  const [snapshot, send] = useGame()

  const line = useMemo(() => {
    try {
      return snapshot.context.lines[row][column]
    } catch {
      return null
    }
  }, [snapshot.context.lines, row, column])

  const result = useMemo(
    () => ({
      variant:
        line && ["misplaced", "correct"].includes(line.type)
          ? line.type
          : undefined,
      letter: line?.value,
      isFlipping:
        snapshot.matches("ingame.revealing") &&
        row === snapshot.context.activeLineIndex,
      sendComplete: () => send({ type: "TILE_ANIMATION_COMPLETE", column }),
    }),
    [column, line, row, send, snapshot],
  )

  return result
}
