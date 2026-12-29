const USED_WORDS_STORAGE_KEY = "wordle-used-words"

type StandaloneNavigator = Navigator & { standalone?: boolean }

const isInstalledPwa = () => {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false
  }

  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as StandaloneNavigator).standalone === true
  )
}

const readUsedWords = (allWords: readonly string[]) => {
  if (!isInstalledPwa()) {
    return []
  }

  try {
    const storedValue = window.localStorage.getItem(USED_WORDS_STORAGE_KEY)
    const storedWords: unknown = storedValue ? JSON.parse(storedValue) : []

    return Array.isArray(storedWords)
      ? storedWords.filter(
          (word): word is string =>
            typeof word === "string" && allWords.includes(word),
        )
      : []
  } catch {
    return []
  }
}

const writeUsedWords = (usedWords: string[]) => {
  if (!isInstalledPwa()) {
    return
  }

  try {
    window.localStorage.setItem(
      USED_WORDS_STORAGE_KEY,
      JSON.stringify(usedWords),
    )
  } catch {
    // Storage can be disabled; gameplay should continue without persistence.
  }
}

export const hasAvailableWord = (allWords: readonly string[]) =>
  allWords.some((word) => !readUsedWords(allWords).includes(word))

export const clearUsedWords = () => {
  if (isInstalledPwa()) {
    window.localStorage.removeItem(USED_WORDS_STORAGE_KEY)
  }
}

export const getNextWord = (allWords: readonly string[]) => {
  const usedWords = readUsedWords(allWords)
  const availableWords = allWords.filter((word) => !usedWords.includes(word))
  const selectedWord = availableWords[Math.floor(Math.random() * availableWords.length)]

  if (!selectedWord) {
    throw new Error("The word list is empty")
  }

  writeUsedWords([...usedWords, selectedWord])

  return selectedWord
}
