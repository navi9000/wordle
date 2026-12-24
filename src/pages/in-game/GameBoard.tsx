import Grid from "../../components/grid/Grid"
import { Keyboard } from "../../components/keyboard/Keyboard"
import styles from "./GameBoard.module.css"

const GameBoard = () => {
  return (
    <section className={styles.board}>
      <Grid />
      <Keyboard />
    </section>
  )
}

export default GameBoard
