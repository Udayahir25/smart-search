import mongoose from 'mongoose'
export function connectDB() {
  if (!process.env.MONGO_URI) throw new Error('Set MONGO_URI in server/.env')
  return mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
  })
}
