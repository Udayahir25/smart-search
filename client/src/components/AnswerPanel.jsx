import { Sparkles } from 'lucide-react'
export default function AnswerPanel({ data }) {
  if (!data.answer && !data.aiError) return null
  return (
    <aside className="panel space-y-3 border-indigo-200">
      <h2>
        <Sparkles />
        AI answer
      </h2>
      <p className="whitespace-pre-wrap">{data.answer || data.aiError}</p>
      {data.sources?.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          Sources{' '}
          {data.sources.map((title, i) => (
            <span key={i} className="badge">
              {title}
            </span>
          ))}
        </div>
      )}
    </aside>
  )
}
