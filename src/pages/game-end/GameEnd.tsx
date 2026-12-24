import ControlButton from "../../components/control-button/ControlButton"
import useGameEnd from "./useGameEnd"
import styles from "./GameEnd.module.css"

const GameEnd = () => {
  const { restart, titleText, titleVariant } = useGameEnd()
  return (
    <div>
      <h1 className={styles[`title_${titleVariant}`]}>{titleText}</h1>
      <ControlButton onClick={restart}>Back to the main screen</ControlButton>
    </div>
  )
}

export default GameEnd
