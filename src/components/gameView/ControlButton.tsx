import type { FC, ComponentProps } from "react"
import cn from "classnames"
import styles from "./ControlButton.module.css"

const ControlButton: FC<ComponentProps<"button">> = ({
  className,
  children,
  ...rest
}) => {
  return (
    <button className={cn(styles.button, className)} {...rest}>
      {children}
    </button>
  )
}

export default ControlButton
