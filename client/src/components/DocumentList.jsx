import { Files } from 'lucide-react'
import DocumentCard from './DocumentCard'
import Spinner from './Spinner'
import EmptyState from './EmptyState'
export default function DocumentList({ docs, loading, deleting, onRemove }) {
  return (
    <section className="panel">
      <h2>
        <Files />
        All documents <small className="badge">{docs.length}</small>
      </h2>
      {loading ? (
        <Spinner />
      ) : docs.length ? (
        docs.map((doc) => (
          <DocumentCard
            key={doc._id}
            doc={doc}
            deleting={deleting}
            onRemove={onRemove}
          />
        ))
      ) : (
        <EmptyState
          title="No documents yet"
          hint="Add your first document above."
        />
      )}
    </section>
  )
}
