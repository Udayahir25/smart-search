import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import documents from './routes/document.routes.js'
import search from './routes/search.routes.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'
const app = express()
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(morgan('dev'))
app.use(express.json())
app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
// Express 5 forwards rejected controller promises to errorHandler.
app.use('/api/documents', documents)
app.use('/api/search', search)
app.use(notFound, errorHandler)
export default app
