import useGame from "../../shared/game/useGame"

export default function useGameEnd() {
  const [context, send] = useGame()

  const isSuccess = context.hasTag("success")

  return {
    restart: () => send({ type: "RESTART" }),
    titleVariant: isSuccess ? "success" : "failure",
    titleText: isSuccess ? "You won" : "You lost",
  }
}
