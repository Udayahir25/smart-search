import { Search } from 'lucide-react'
export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-5 sm:px-7">
        <span className="rounded-xl bg-indigo-600 p-2.5 text-white shadow-sm">
          <Search size={25} strokeWidth={2.6} />
        </span>
        <div>
          <h1 className="text-xl font-bold tracking-tight">Smart Search</h1>
          <p className="text-xs text-slate-500 sm:text-sm">
            Your personal knowledge base
          </p>
        </div>
      </div>
    </header>
  )
}
