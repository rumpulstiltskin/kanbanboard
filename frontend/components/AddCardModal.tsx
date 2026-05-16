'use client'

import { useState, useRef, useEffect } from 'react'

interface AddCardModalProps {
  columnTitle: string
  onAdd: (title: string, details: string) => void
  onClose: () => void
}

export function AddCardModal({ columnTitle, onAdd, onClose }: AddCardModalProps) {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd(trimmed, details.trim())
    onClose()
  }

  function handleBackdropClick(e: React.MouseEvent) {
    if (e.target === e.currentTarget) onClose()
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
        <h2 className="text-lg font-semibold text-[#032147] mb-4">
          Add card to <span className="text-[#209dd7]">{columnTitle}</span>
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-[#888888] mb-1">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              ref={inputRef}
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Card title"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#032147] focus:outline-none focus:ring-2 focus:ring-[#209dd7]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#888888] mb-1">Details</label>
            <textarea
              value={details}
              onChange={e => setDetails(e.target.value)}
              placeholder="Optional description"
              rows={3}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#032147] focus:outline-none focus:ring-2 focus:ring-[#209dd7] resize-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-[#888888] hover:text-[#032147] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              data-testid="modal-submit"
              className="px-4 py-2 text-sm font-medium text-white bg-[#753991] rounded-lg hover:bg-[#5e2c75] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Add card
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
