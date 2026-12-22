export function exhaustiveCheck(input: never) {
  console.warn(`Unexpected value: ${input}`)
}
