import { useEffect } from 'react'
import { X } from 'lucide-react'
export default function Toast({ toast, setToast }) {
  useEffect(() => {
    const timer = setTimeout(() => setToast(null), 5000)
    return () => clearTimeout(timer)
  }, [toast, setToast])
  return (
    <div
      role="alert"
      className={
        'fixed inset-x-4 bottom-5 mx-auto flex w-fit max-w-[90%] items-center gap-4 rounded-xl p-4 text-white shadow-lg ' +
        (toast.error ? 'bg-red-700' : 'bg-slate-900')
      }
    >
      {toast.message}
      <button aria-label="Dismiss" onClick={() => setToast(null)}>
        <X size={18} />
      </button>
    </div>
  )
}
