import "./App.css"

import { GameProvider } from "./shared/game/GameProvider"
import GameView from "./shared/screens/GameView"

function App() {
  return (
    <GameProvider>
      <GameView />
    </GameProvider>
  )
}

export default App
