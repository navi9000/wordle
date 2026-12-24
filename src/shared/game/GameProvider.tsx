import { type PropsWithChildren } from "react"
import { useMachine } from "@xstate/react"
import { gameMachine } from "./gameMachine"
import { MachineContext } from "./MachineContext"

export const GameProvider = ({ children }: PropsWithChildren) => {
  const machine = useMachine(gameMachine)

  return (
    <MachineContext.Provider value={machine}>
      {children}
    </MachineContext.Provider>
  )
}
