import { FC } from "react"
import { AiOutlineEnter } from "react-icons/ai"
import { MdOutlineKeyboardBackspace } from "react-icons/md"
import { KeyboardKeyProps } from "../../types"
import useGame from "../../shared/game/useGame"
import { exhaustiveCheck } from "../../utils/guards"

export default function useKeyboardKey({ type, letter }: KeyboardKeyProps) {
  const [{ context }, send] = useGame()

  const callback = () => {
    switch (type) {
      case "letter":
      case undefined:
        return send({ type: "ADD_LETTER", value: letter })
      case "enter":
        return send({ type: "SUBMIT" })
      case "backspace":
        return send({ type: "REMOVE_LETTER" })
      default:
        exhaustiveCheck(type)
    }
  }

  const View: FC = () => {
    switch (type) {
      case "letter":
      case undefined:
        return <span>{letter}</span>
      case "enter":
        return <AiOutlineEnter size="1rem" />
      case "backspace":
        return <MdOutlineKeyboardBackspace />
      default:
        exhaustiveCheck(type)
    }
  }

  const disabled = !!letter && context.missedLetters.includes(letter)

  return {
    callback,
    disabled,
    View,
  }
}
