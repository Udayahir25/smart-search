import { useState } from 'react'
import { Search, Sparkles } from 'lucide-react'
import Spinner from './Spinner'
export default function SearchBar({ onSearch, searching, reset }) {
  const [query, setQuery] = useState('')
  const [ai, setAI] = useState(false)
  return (
    <form
      className="panel"
      onSubmit={(event) => {
        event.preventDefault()
        onSearch(query.trim(), ai)
      }}
    >
      <div className="mb-5 flex items-center justify-between gap-1">
        <h2>
          <Search />
          Search
        </h2>
        <button
          type="button"
          role="switch"
          aria-checked={ai}
          className="flex items-center gap-2 font-medium"
          onClick={() => {
            setAI(!ai)
            reset()
          }}
        >
          <Sparkles size={16} className="text-indigo-600" />
          Ask AI
          <span
            className={
              'w-9 rounded-full p-0.5 ' +
              (ai ? 'bg-indigo-600' : 'bg-slate-300')
            }
          >
            <span
              className={
                'block size-4 rounded-full bg-white transition ' +
                (ai ? 'translate-x-4' : '')
              }
            />
          </span>
        </button>
      </div>
      <div className="flex gap-2">
        <input
          aria-label="Search documents"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            reset()
          }}
          placeholder="Search your documents…"
        />
        <button disabled={!query.trim() || searching} className="primary">
          {searching ? <Spinner /> : <Search size={17} />}Search
        </button>
      </div>
    </form>
  )
}
