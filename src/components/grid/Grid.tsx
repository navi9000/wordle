import type { FC } from "react"
import { MAX_STEPS } from "../../config/constants"
import Row from "./Row"
import styles from "./Grid.module.css"
import useGrid from "../gameProvider/useGrid"

const Grid: FC = () => {
  const { rowLength } = useGrid()

  return (
    <div className={styles.grid}>
      {Array.from({ length: MAX_STEPS }, (_, index) => (
        <Row key={index} row={index} length={rowLength} />
      ))}
    </div>
  )
}

export default Grid
