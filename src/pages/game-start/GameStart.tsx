import ControlButton from "../../components/control-button/ControlButton"
import useGameStart from "./useGameStart"

const GameStart = () => {
  const { start } = useGameStart()

  return <ControlButton onClick={start}>Start Game</ControlButton>
}

export default GameStart
