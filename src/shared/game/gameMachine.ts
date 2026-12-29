import { EventObject, createMachine, assign } from "xstate"
import { LetterValue, type Letter } from "../../types"
import { MAX_STEPS } from "../../config/constants"
import words from "./words.json"
import { clearUsedWords, getNextWord, hasAvailableWord } from "./wordHistory"

function assertEvent<TEvent extends EventObject, Type extends TEvent["type"]>(
  ev: TEvent,
  type: Type,
): asserts ev is Extract<TEvent, { type: Type }> {
  if (ev.type !== type) {
    throw new Error("Unexpected event type")
  }
}

const getInitialContext = () => ({
  word: "",
  lines: [],
  activeLineIndex: 0,
  completedTileAnimations: [],
  missedLetters: [],
  hitLetters: [],
  isWon: false,
})

const getRandomWord = () => {
  return getNextWord(words.list)
}

export const gameMachine = createMachine(
  {
    /** @xstate-layout N4IgpgJg5mDOIC5QAoC2BDAxgCwJYDswBKAOlwgBswBiAZQBUBBAJXoG0AGAXUVAAcA9rFwAXXAPy8QAD0QBGAKwAmEgHYALBw5KOANkW7VAZjm6ANCACe8gBwr1ATi1bVWpUYXr1AX28W0WHiEpARQ6Kg0jAAiUQD6ADIAovT0icycPEgggsJiElKyCA42JF6qCtpyclo2qg4W1gg2hiTNSsp6Shq6Hr7+GDgExGT4YRHUzIkAsgDyAGqJCcmp6dxSOaLiklmFdg2Iqq6lDuWKSroOxUZGfSABg8EjYzS0AKoAQlMAkuxrWRt5bagQrVEpGbSOVR2OQOXRKWr7BC6dQKEgcIzlDi1IzIhQKVS3e5BYahcI0DLrISbfI7RDg9QkOTgjgw8qGdS6cxWRAOIwqQztdpYow2LE2QkDYkhUZk6hsOSZfhUwEFOkcBlMrSshTszmIk4ldR2ZTI9E47QSwJDUjPGYANzAACcJokGCxforssqtqqkUpERU5K08VpdBx8aoDL4-CB8AIIHApETrZTcj7aQgALRcxoOVHq5yFwtKS0PEmUMCp6lAmSIdT+7kIGFglE2Dw9dRVZE+GPJx6kiJVlUZuQ6RkORyXfHhnEafVHJRdZQKYqOdQY0tSki2h2Oofp4F1mwlVQ6dU9DE2ByjxFtjhqbQKEw6npwku9yXW7dk+1OkiwABXTBMDgeB-m9GlDwQJ9dDUM8OWuKFrwbXM5BKM5lAQ090TkTcvx3P8ADN0FwCgAMdStwLTSDa2gnE4K0BDL2Q+dYORQU4U8Rw5AJaMgA */
    initial: "idle",
    types: {
      context: {} as {
        word: string
        lines: Letter[][]
        activeLineIndex: number
        completedTileAnimations: number[]
        missedLetters: LetterValue[]
        hitLetters: LetterValue[]
        isWon: boolean
      },
      tags: {} as "idle" | "ingame" | "success" | "failure" | "exhausted",
      events: {} as
        | {
            type: "START"
          }
        | {
            type: "ADD_LETTER"
            value: LetterValue
          }
        | { type: "REMOVE_LETTER" }
        | { type: "SUBMIT" }
        | { type: "INVALID_SUBMISSION_ANIMATION_COMPLETE" }
        | { type: "TILE_ANIMATION_COMPLETE"; column: number }
        | { type: "RESTART" }
        | { type: "RESET_WORDS" },
    },
    context: getInitialContext(),
    states: {
      idle: {
        tags: "idle",
        on: {
          START: [
            {
              target: "ingame",
              actions: "setUpGame",
              guard: "hasAvailableWord",
            },
            {
              target: "exhausted",
            },
          ],
        },
      },
      ingame: {
        tags: "ingame",
        initial: "playing",
        states: {
          playing: {
            always: [
              {
                target: "#gameOverSuccess",
                guard: "isWon",
              },
              {
                target: "#gameOverFailure",
                guard: "isGameOver",
              },
            ],
            on: {
              ADD_LETTER: {
                guard: "hasRoom",
                actions: "addLetter",
              },
              REMOVE_LETTER: {
                guard: "hasLetters",
                actions: "removeLetter",
              },
              SUBMIT: [
                {
                  guard: "isValidEntry",
                  target: "revealing",
                  actions: "checkLine",
                },
                {
                  target: "shaking",
                },
              ],
            },
          },
          shaking: {
            on: {
              INVALID_SUBMISSION_ANIMATION_COMPLETE: {
                target: "playing",
              },
            },
          },
          revealing: {
            on: {
              TILE_ANIMATION_COMPLETE: [
                {
                  guard: "isLastTileAnimation",
                  target: "playing",
                  actions: ["recordTileAnimation", "addNewLine"],
                },
                {
                  guard: "isNewTileAnimation",
                  actions: "recordTileAnimation",
                },
              ],
            },
          },
        },
      },
      gameOver: {
        initial: "success",
        states: {
          success: {
            id: "gameOverSuccess",
            tags: "success",
          },
          failure: {
            id: "gameOverFailure",
            tags: "failure",
          },
        },
        on: {
          RESTART: {
            target: "idle",
            actions: "restartGame",
          },
        },
      },
      exhausted: {
        tags: "exhausted",
        on: {
          RESET_WORDS: {
            target: "idle",
            actions: "resetWords",
          },
        },
      },
    },
  },
  {
    actions: {
      setUpGame: assign({
        word: ({ context }) => (context.word = getRandomWord().toUpperCase()),
        activeLineIndex: ({ context }) => (context.activeLineIndex = 0),
        lines: ({ context }) => (context.lines = [[]]),
      }),
      addLetter: assign({
        lines: ({ context, event }) => {
          assertEvent(event, "ADD_LETTER")
          const index = context.activeLineIndex
          const newLines = structuredClone(context.lines)
          newLines[index] = newLines[index].concat({
            value: event.value,
            type: "default",
          })
          return newLines
        },
      }),
      removeLetter: assign({
        lines: ({ context }) => {
          const newLines = structuredClone(context.lines)
          newLines[context.activeLineIndex].pop()
          return newLines
        },
      }),
      checkLine: assign(({ context }) => {
        const newContext = structuredClone(context)
        newContext.completedTileAnimations = []
        newContext.lines[newContext.activeLineIndex].forEach(
          (letter, index) => {
            const value = letter.value
            const isHit = newContext.word.includes(value)
            const isCorrect = value === newContext.word[index]
            if (isHit && !newContext.hitLetters.includes(value)) {
              newContext.hitLetters.push(value)
            }
            if (!isHit && !newContext.missedLetters.includes(value)) {
              newContext.missedLetters.push(value)
            }
            if (isCorrect) {
              letter.type = "correct"
            }
            if (!isCorrect && isHit) {
              letter.type = "misplaced"
            }
            if (
              newContext.lines[newContext.activeLineIndex]
                .map((letter) => letter.value)
                .join("") === newContext.word
            ) {
              newContext.isWon = true
            }
          },
        )
        return newContext
      }),
      recordTileAnimation: assign(({ context, event }) => {
        assertEvent(event, "TILE_ANIMATION_COMPLETE")
        return {
          completedTileAnimations: [
            ...context.completedTileAnimations,
            event.column,
          ],
        }
      }),
      addNewLine: assign({
        lines: ({ context }) => {
          const updatedLines = structuredClone(context.lines)
          updatedLines.push([])
          return updatedLines
        },
        activeLineIndex: ({ context }) => context.activeLineIndex + 1,
        completedTileAnimations: () => [],
      }),
      restartGame: assign(getInitialContext()),
      resetWords: () => clearUsedWords(),
    },
    guards: {
      hasRoom: ({ context: { lines, activeLineIndex, word } }) =>
        lines[activeLineIndex].length < word.length,
      hasLetters: ({ context: { lines, activeLineIndex } }) =>
        lines[activeLineIndex].length > 0,
      isWon: ({ context: { isWon } }) => isWon,
      isGameOver: ({ context: { activeLineIndex } }) =>
        activeLineIndex === MAX_STEPS,
      isValidEntry: ({ context: { lines, activeLineIndex, word } }) => {
        const line = lines[activeLineIndex]
        return (
          line.length === word.length &&
          words.list.includes(
            line
              .map((letter) => letter.value)
              .join("")
              .toLowerCase(),
          )
        )
      },
      hasAvailableWord: () => hasAvailableWord(words.list),
      isNewTileAnimation: ({ context, event }) =>
        event.type === "TILE_ANIMATION_COMPLETE" &&
        !context.completedTileAnimations.includes(event.column),
      isLastTileAnimation: ({ context, event }) =>
        event.type === "TILE_ANIMATION_COMPLETE" &&
        !context.completedTileAnimations.includes(event.column) &&
        context.completedTileAnimations.length + 1 >= context.word.length,
    },
  },
)
