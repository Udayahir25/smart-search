import Document from '../models/Document.js'
import ApiError from '../utils/ApiError.js'
export async function create(req, res) {
  const data = await Document.create(req.body)
  res.status(201).json({ success: true, data })
}
export async function list(req, res) {
  const { q = '' } = req.query
  if (typeof q !== 'string' || q.length > 1000)
    throw new ApiError(400, 'Use a keyword up to 1,000 characters.')
  const pattern = new RegExp(q.replace(/[.*+?^$()|[\]{}\\]/g, '\\$&'), 'i')
  const filter = q ? { $or: [{ title: pattern }, { content: pattern }] } : {}
  const data = await Document.find(filter)
    .sort({ createdAt: -1, _id: -1 })
    .lean()
  res.json({ success: true, data })
}
export async function remove(req, res) {
  const doc = await Document.findByIdAndDelete(req.params.id)
  if (!doc) throw new ApiError(404, 'Document not found')
  res.json({ success: true, data: { message: 'Document deleted' } })
}
