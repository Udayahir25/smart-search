import { useState } from 'react'
import { FilePlus2, Plus } from 'lucide-react'
import Spinner from './Spinner'
export default function DocumentForm({ onAdd, saving, loading }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const shortTitle = title.trim().length < 3
  const shortContent = content.trim().length < 10
  async function submit(event) {
    event.preventDefault()
    setSubmitted(true)
    if (shortTitle || shortContent) return
    if (await onAdd({ title, content })) {
      setTitle('')
      setContent('')
      setSubmitted(false)
    }
  }
  return (
    <form className="panel grid gap-4" onSubmit={submit}>
      <h2>
        <FilePlus2 />
        Add document
      </h2>
      <label>
        <span>
          Title <small>{title.length} / 150</small>
        </span>
        <input
          disabled={saving}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={150}
          placeholder="Document title"
        />
        {submitted && shortTitle && <em>Enter at least 3 characters.</em>}
      </label>
      <label>
        <span>
          Content <small>{content.length} / 10,000</small>
        </span>
        <textarea
          disabled={saving}
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={10000}
          placeholder="Write or paste your content here…"
        />
        {submitted && shortContent && <em>Enter at least 10 characters.</em>}
      </label>
      <button className="primary" disabled={saving || loading}>
        {saving ? <Spinner /> : <Plus size={18} />}Add document
      </button>
    </form>
  )
}
