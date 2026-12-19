/*
Count each distinct query word once per field. Matching both fields earns
two points. Drop unrelated documents and prefer newer ones on equal scores.
*/
const stopWords = new Set(
  'the is a an of to in and or for on with what how why'.split(' '),
)

export function tokenize(text) {
  return text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []
}

export function queryWords(query) {
  const words = [...new Set(tokenize(query))]
  const keywords = words.filter((word) => !stopWords.has(word))
  return keywords.length ? keywords : words
}

export function snippet(content, matches) {
  let position = 0
  for (const token of content.matchAll(/[\p{L}\p{N}]+/gu)) {
    if (matches.has(token[0].toLowerCase())) {
      position = token.index
      break
    }
  }
  const start = Math.max(0, Math.min(position - 55, content.length - 150))
  const end = start + 150
  return (
    (start ? '...' : '') +
    content.slice(start, end) +
    (end < content.length ? '...' : '')
  )
}

export function scoreDocument(doc, words) {
  const title = new Set(tokenize(doc.title))
  const content = new Set(tokenize(doc.content))
  let score = 0
  const matchedWords = []
  for (const word of words) {
    if (title.has(word)) score++
    if (content.has(word)) score++
    if (title.has(word) || content.has(word)) matchedWords.push(word)
  }
  return { ...doc, score, matchedWords }
}

export function search(documents, query) {
  const words = queryWords(query)
  return documents
    .map((doc) => scoreDocument(doc, words))
    .filter((doc) => doc.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || new Date(b.createdAt) - new Date(a.createdAt),
    )
    .slice(0, 3)
    .map((doc) => ({
      ...doc,
      snippet: snippet(doc.content, new Set(doc.matchedWords)),
    }))
}
