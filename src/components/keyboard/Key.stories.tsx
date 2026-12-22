import type { Meta, StoryObj } from "@storybook/react"
import { Key } from "./Key"
import { AiOutlineEnter } from "react-icons/ai"
import { MdOutlineKeyboardBackspace } from "react-icons/md"

const KeyStory = {
  title: "Game/Key",
  component: Key,
  argTypes: {
    type: {
      control: "select",
      options: ["letter", "enter", "backspace"],
    },
  },
} satisfies Meta<typeof Key>

export default KeyStory

type Story = StoryObj<typeof KeyStory>

export const Letter: Story = {
  args: {
    type: "letter",
    children: <span>A</span>,
  },
}

export const Disabled: Story = {
  args: {
    type: "letter",
    disabled: true,
    children: <span>A</span>,
  },
}

export const Enter: Story = {
  args: {
    type: "enter",
    children: <AiOutlineEnter size="1rem" />,
  },
}

export const Backspace: Story = {
  args: {
    type: "backspace",
    children: <MdOutlineKeyboardBackspace />,
  },
}
