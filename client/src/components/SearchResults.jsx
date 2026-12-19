import { ListOrdered } from 'lucide-react'
import EmptyState from './EmptyState'
import AnswerPanel from './AnswerPanel'
import Spinner from './Spinner'
function Highlight({ result }) {
  return result.snippet
    .split(/([\p{L}\p{N}]+)/gu)
    .map((part, i) =>
      result.matchedWords.includes(part.toLowerCase()) ? (
        <mark key={i}>{part}</mark>
      ) : (
        part
      ),
    )
}
export default function SearchResults({ response, searching }) {
  return (
    <div aria-live="polite" className="grid min-w-0 gap-6">
      {response && <AnswerPanel data={response} />}
      <section className="panel">
        <h2>
          <ListOrdered />
          Search results
        </h2>
        {searching ? (
          <div className="grid place-items-center py-16">
            <Spinner />
            Searching…
          </div>
        ) : !response ? (
          <EmptyState
            large
            title="Ready to search"
            hint="Enter keywords above to find relevant documents."
          />
        ) : !response.results.length ? (
          <EmptyState
            large
            title="No matching documents found"
            hint="Try different keywords or a shorter query."
          />
        ) : (
          response.results.map((result, index) => (
            <article
              key={result._id}
              className="mt-5 rounded-xl border border-slate-200 p-4"
            >
              <div className="mb-2 flex items-center gap-3">
                <span className="font-bold text-indigo-600">#{index + 1}</span>
                <h3 className="flex-1">{result.title}</h3>
                <span className="badge">Score: {result.score}</span>
              </div>
              <p>
                <Highlight result={result} />
              </p>
            </article>
          ))
        )}
      </section>
    </div>
  )
}
