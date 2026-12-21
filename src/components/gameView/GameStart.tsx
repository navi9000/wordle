import useGameStart from "../gameProvider/useGameStart"
import ControlButton from "./ControlButton"

const GameStart = () => {
  const { start } = useGameStart()

  return <ControlButton onClick={start}>Start Game</ControlButton>
}

export default GameStart
