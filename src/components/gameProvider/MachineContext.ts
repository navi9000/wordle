import { createContext } from "react"
import { useMachine } from "@xstate/react"

export const MachineContext = createContext<
  ReturnType<typeof useMachine> | undefined
>(undefined)
