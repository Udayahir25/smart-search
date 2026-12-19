import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import Spinner from './Spinner'
export default function DocumentCard({ doc, deleting, onRemove }) {
  const [confirm, setConfirm] = useState(false)
  return (
    <article className="mt-4 border-t border-slate-100 pt-4">
      <div className="flex items-start justify-between gap-2">
        <h3>{doc.title}</h3>
        <button
          aria-label={'Delete ' + doc.title}
          className="p-1 text-slate-400 hover:text-red-600"
          onClick={() => setConfirm(true)}
        >
          <Trash2 size={17} />
        </button>
      </div>
      <p className="my-1 line-clamp-2">{doc.content}</p>
      <small>
        {new Date(doc.createdAt).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })}
      </small>
      {confirm && (
        <div className="mt-2 flex items-center gap-3">
          Are you sure?
          <button disabled={!!deleting} onClick={() => setConfirm(false)}>
            Cancel
          </button>
          <button
            disabled={!!deleting}
            className="font-semibold text-red-600"
            onClick={() => onRemove(doc._id)}
          >
            {deleting === doc._id ? <Spinner /> : 'Delete'}
          </button>
        </div>
      )}
    </article>
  )
}
