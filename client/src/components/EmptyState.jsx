import { FolderOpen } from 'lucide-react'
export default function EmptyState({ large, title, hint }) {
  return (
    <div
      className={
        'grid justify-items-center text-center ' +
        (large ? 'py-8 sm:py-16' : 'pt-7 pb-3')
      }
    >
      {large ? (
        <svg viewBox="0 0 200 140" className="mb-4 w-44" aria-hidden="true">
          <ellipse cx="98" cy="73" rx="82" ry="58" fill="#eef2ff" />
          <g
            stroke="#818cf8"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <rect
              x="52"
              y="28"
              width="68"
              height="88"
              rx="8"
              fill="#c7d2fe"
              transform="rotate(-12 86 72)"
            />
            <rect
              x="70"
              y="19"
              width="68"
              height="91"
              rx="8"
              fill="white"
              transform="rotate(6 104 65)"
            />
            <path d="M87 39l25 3M85 52l38 4M84 65l23 2M82 78l16 2M31 33v10m-5-5h10m127 4v14m-7-7h14" />
            <path d="M145 101l20 22" stroke="#4338ca" strokeWidth="11" />
            <circle
              cx="126"
              cy="84"
              r="26"
              fill="#e0e7ff"
              stroke="#4f46e5"
              strokeWidth="6"
            />
            <path d="M111 83q1-11 12-14" stroke="white" strokeWidth="5" />
          </g>
        </svg>
      ) : (
        <FolderOpen size={32} className="mb-3 text-indigo-400" />
      )}
      <h3 className="mb-1 text-base">{title}</h3>
      <p>{hint}</p>
    </div>
  )
}
