import useGameEnd from "../gameProvider/useGameEnd"
import ControlButton from "./ControlButton"

const GameEnd = () => {
  const { restart, gameResult, isSuccess } = useGameEnd()
  return (
    <div>
      <h1
        style={{
          color: isSuccess ? "var(--success-light)" : "var(--error-light)",
        }}
      >
        {gameResult}
      </h1>
      <ControlButton onClick={restart}>Back to the main screen</ControlButton>
    </div>
  )
}

export default GameEnd
