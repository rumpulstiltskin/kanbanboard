'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Card as CardType } from '../types/kanban'

interface CardProps {
  card: CardType
  columnId: string
  onDelete: () => void
  isDragging?: boolean
}

export function Card({ card, columnId, onDelete, isDragging = false }: CardProps) {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: card.id, data: { columnId } })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.35 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group bg-white rounded-lg shadow-sm border border-gray-100 p-3 cursor-grab active:cursor-grabbing transition-shadow hover:shadow-md ${isDragging ? 'rotate-1' : ''}`}
      {...attributes}
      {...listeners}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-[#032147] leading-snug flex-1">{card.title}</p>
        <button
          onClick={e => {
            e.stopPropagation()
            onDelete()
          }}
          onPointerDown={e => e.stopPropagation()}
          className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all flex-shrink-0 mt-0.5"
          aria-label="Delete card"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      {card.details && (
        <p className="mt-1.5 text-xs text-[#888888] leading-relaxed line-clamp-2">{card.details}</p>
      )}
    </div>
  )
}
