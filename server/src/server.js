import 'dotenv/config'
import app from './app.js'
import { connectDB } from './config/db.js'
const port = process.env.PORT || 5000
try {
  await connectDB()
  app.listen(port, () => console.log('Smart Search API on port ' + port))
} catch (error) {
  console.error('Check MONGO_URI and MongoDB availability.', error.name)
  process.exitCode = 1
}

