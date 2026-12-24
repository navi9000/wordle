import type { Meta, StoryObj } from "@storybook/react"
import { Keyboard } from "./Keyboard"
import { GameProvider } from "../../shared/game/GameProvider"

const KeyboardStory = {
  title: "Game/Keyboard",
  component: Keyboard,
  argTypes: {
    type: {
      control: "select",
      options: ["letter", "enter", "backspace"],
    },
  },
  decorators: [
    (Story) => (
      <GameProvider>
        <Story />
      </GameProvider>
    ),
  ],
} satisfies Meta<typeof Keyboard>

export default KeyboardStory

type Story = StoryObj<typeof KeyboardStory>

export const Initial: Story = {}
