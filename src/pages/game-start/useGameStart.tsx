import useGame from "../../shared/game/useGame"

export default function useGameStart() {
  const [, send] = useGame()

  return {
    start: () => send({ type: "START" }),
  }
}
