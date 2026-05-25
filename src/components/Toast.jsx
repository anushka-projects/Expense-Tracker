import { CheckCircle2, X } from 'lucide-react'

function Toast({ message, onClose }) {
  if (!message) return null

  return (
    <div className="fixed bottom-5 right-5 z-[60] rounded-xl border border-emerald-300/20 bg-emerald-400/15 px-4 py-3 text-sm text-emerald-100 shadow-xl backdrop-blur">
      <div className="flex items-center gap-2">
        <CheckCircle2 className="h-4 w-4" />
        <span>{message}</span>
        <button
          type="button"
          onClick={onClose}
          className="ml-2 rounded-md p-1 text-emerald-100/80 transition-all duration-300 hover:bg-emerald-300/20"
          aria-label="Close toast"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}

export default Toast