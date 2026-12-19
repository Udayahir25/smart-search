import mongoose from 'mongoose'
import ApiError from '../utils/ApiError.js'
export function validateDocument(req, res, next) {
  const { title, content } = req.body || {}
  if (
    typeof title !== 'string' ||
    title.trim().length < 3 ||
    title.trim().length > 150
  )
    throw new ApiError(400, 'Title must be 3–150 characters.')
  if (
    typeof content !== 'string' ||
    content.trim().length < 10 ||
    content.trim().length > 10000
  )
    throw new ApiError(400, 'Content must be 10–10,000 characters.')
  req.body = { title: title.trim(), content: content.trim() }
  next()
}
export function validateSearch(req, res, next) {
  const { query, useAI = false } = req.body || {}
  if (typeof query !== 'string' || !query.trim())
    throw new ApiError(400, 'Enter a search query.')
  if (typeof useAI !== 'boolean')
    throw new ApiError(400, 'useAI must be a boolean.')
  next()
}
export function validateId(req, res, next) {
  if (!mongoose.isObjectIdOrHexString(req.params.id))
    throw new ApiError(400, 'Invalid document ID.')
  next()
}
