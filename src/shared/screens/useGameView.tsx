import useGame from "../game/useGame"

export default function useGameView() {
  const [snapshot] = useGame()

  return {
    isGameStart: snapshot.hasTag("idle"),
    isInGame: snapshot.hasTag("ingame"),
    isGameEnd: snapshot.hasTag("success") || snapshot.hasTag("failure"),
    isWordsExhausted: snapshot.hasTag("exhausted"),
  }
}
