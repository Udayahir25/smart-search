import mongoose from 'mongoose'
const schema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 150,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 10000,
    },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false },
)
export default mongoose.model('Document', schema)
