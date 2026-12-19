import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDB } from './config/db.js'
import Document from './models/Document.js'
const samples = [
  [
    'React components',
    'React builds interfaces from reusable components. Props pass data down the tree. State changes trigger a new render.',
  ],
  [
    'MongoDB collections',
    'MongoDB stores data in flexible documents grouped into collections. An index can speed up a search across documents.',
  ],
  [
    'Express routing',
    'Express maps HTTP methods and paths to route handlers. Middleware can validate a request before the API saves data.',
  ],
  [
    'JWT authentication',
    'A JWT carries signed claims. An API checks the signature and expiry before accepting a token for authentication.',
  ],
  [
    'REST API design',
    'A REST API exposes resources through URLs. Use HTTP GET to read data, POST to create a resource and DELETE to remove one.',
  ],
]
try {
  await connectDB()
  for (const [title, content] of samples) {
    await Document.updateOne(
      { title, content },
      { $setOnInsert: { title, content } },
      { upsert: true },
    )
  }
  console.log('Five sample documents ready.')
} finally {
  await mongoose.disconnect()
}
