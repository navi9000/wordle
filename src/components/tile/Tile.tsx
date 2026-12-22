import { FC, PropsWithChildren } from "react"
import cn from "classnames"
import styles from "./Tile.module.css"
import useGridTile from "../gameProvider/useGridTile"

type Props = {
  variant?: "default" | "misplaced" | "correct"
  flipDelay?: number
}

type ContextProps = {
  row: number
  column: number
}

export const Tile: FC<PropsWithChildren<Props>> = ({
  variant = "default",
  flipDelay = 0,
  children,
}) => {
  return (
    <div
      style={{ animationDelay: `${flipDelay}ms` }}
      className={cn(styles.tile, {
        [styles[`tile_${variant}`]]: variant,
      })}
    >
      {children}
    </div>
  )
}

const TileWithContext: FC<ContextProps> = ({ row, column }) => {
  const { variant, letter } = useGridTile({
    row,
    column,
  })

  return (
    <Tile variant={variant} flipDelay={column * 150}>
      {letter}
    </Tile>
  )
}

export default TileWithContext
