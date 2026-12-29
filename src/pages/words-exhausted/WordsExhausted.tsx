import ControlButton from "../../components/control-button/ControlButton"
import useGame from "../../shared/game/useGame"
import styles from "../game-end/GameEnd.module.css"

const WordsExhausted = () => {
  const [, send] = useGame()

  return (
    <div>
      <h1 className={styles.title_failure}>All words exhausted</h1>
      <ControlButton onClick={() => send({ type: "RESET_WORDS" })}>
        Start over
      </ControlButton>
    </div>
  )
}

export default WordsExhausted
