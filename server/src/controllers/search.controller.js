import { askAI } from '../services/gemini.service.js'
import Document from '../models/Document.js'
import { search } from '../services/search.service.js'
export async function find(req, res) {
  const { query, useAI = false } = req.body
  const results = search(await Document.find().lean(), query)
  const data = { results }
  if (!results.length)
    data.message = 'No relevant documents found for your query.'
  if (useAI && results.length) Object.assign(data, await askAI(query, results))
  res.json({ success: true, data })
}
