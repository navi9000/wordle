import { FC, ReactNode } from "react"
import { KeyboardKeyProps } from "../../types"
import cn from "classnames"
import styles from "./Key.module.css"
import useKeyboardKey from "../gameProvider/useKeyboardKey"

export const Key: FC<{
  callback?: () => void
  type: KeyboardKeyProps["type"]
  disabled?: boolean
  children: ReactNode
}> = (props) => {
  return (
    <div
      className={cn(styles.key, {
        [styles[`key_${props.type}`]]: props.type,
        [styles.key_disabled]: "disabled" in props && props.disabled,
      })}
      onClick={props.callback}
    >
      {props.children}
    </div>
  )
}

const KeyWithContext: FC<KeyboardKeyProps> = (props) => {
  const { callback, disabled, View } = useKeyboardKey(props)

  return (
    <Key callback={callback} disabled={disabled} type={props.type}>
      <View />
    </Key>
  )
}

export default KeyWithContext
