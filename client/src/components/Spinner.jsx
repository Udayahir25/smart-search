import { LoaderCircle } from 'lucide-react'
export default function Spinner() {
  return (
    <LoaderCircle aria-label="Loading" className="animate-spin" size={18} />
  )
}
