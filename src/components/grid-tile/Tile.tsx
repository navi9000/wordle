import { FC, PropsWithChildren } from "react"
import cn from "classnames"
import styles from "./Tile.module.css"
import useGridTile from "./useGridTile"
// import useGridTile from "../../state/useGridTile"

type Props = {
  variant?: "default" | "misplaced" | "correct"
  flipDelay?: number
  isFlipping?: boolean
  onFlipComplete?: () => void
}

type ContextProps = {
  row: number
  column: number
}

export const Tile: FC<PropsWithChildren<Props>> = ({
  variant = "default",
  flipDelay = 0,
  isFlipping = false,
  onFlipComplete,
  children,
}) => {
  return (
    <div
      style={{ animationDelay: `${flipDelay}ms` }}
      onAnimationEnd={(event) => {
        if (isFlipping && event.target === event.currentTarget) {
          onFlipComplete?.()
        }
      }}
      className={cn(styles.tile, {
        [styles[`tile_${variant}`]]: variant,
        [styles.tile_flipping]: isFlipping,
      })}
    >
      {children}
    </div>
  )
}

const TileWithContext: FC<ContextProps> = ({ row, column }) => {
  const { variant, letter, isFlipping, sendComplete } = useGridTile({
    row,
    column,
  })

  return (
    <Tile
      variant={variant}
      flipDelay={column * 150}
      isFlipping={isFlipping}
      onFlipComplete={sendComplete}
    >
      {letter}
    </Tile>
  )
}

export default TileWithContext
