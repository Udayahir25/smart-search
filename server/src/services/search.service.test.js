import test from 'node:test'
import assert from 'node:assert/strict'
import { search, queryWords } from './search.service.js'
function doc(content, title = '', createdAt = 1) {
  return { title, content, createdAt }
}
test('case, punctuation and duplicates', () => {
  const [hit] = search([doc('React, REACT!', 'React')], 'What is react REACT?')
  assert.equal(hit.score, 2)
  assert.deepEqual(hit.matchedWords, ['react'])
})
test('unrelated documents disappear', () =>
  assert.deepEqual(search([doc('rain')], 'sun'), []))
test('whole words only', () =>
  assert.deepEqual(search([doc('party')], 'art'), []))
test('score first, then newest', () => {
  const docs = [
    doc('cat', 'old', 1),
    doc('cat', 'new', 2),
    doc('cat dog', 'both', 0),
  ]
  assert.deepEqual(
    search(docs, 'cat dog').map((d) => d.title),
    ['both', 'new', 'old'],
  )
})
test('limit to three', () =>
  assert.equal(search(Array(5).fill(doc('a cat')), 'cat').length, 3))
test('keep stop words if necessary', () =>
  assert.deepEqual(queryWords('The AND'), ['the', 'and']))
