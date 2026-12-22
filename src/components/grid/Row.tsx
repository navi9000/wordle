import { FC } from "react"
import cn from "classnames"
import Tile from "../tile/Tile"
import styles from "./Row.module.css"
import useGridRow from "../gameProvider/useGridRow"

type Props = {
  length?: number
  row: number
}

const Row: FC<Props> = ({ length = 5, row }) => {
  const { isShaking, registerAnimationEnd } = useGridRow({ row })

  return (
    <div
      className={cn(styles.row, {
        [styles.row_shaking]: isShaking,
      })}
      onAnimationEnd={registerAnimationEnd}
    >
      {Array.from({ length }, (_, index) => (
        <Tile key={index} row={row} column={index} />
      ))}
    </div>
  )
}

export default Row
