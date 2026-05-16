'use client'

import { useState } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Card } from './Card'
import { AddCardModal } from './AddCardModal'
import type { Column as ColumnType } from '../types/kanban'

interface ColumnProps {
  column: ColumnType
  onAddCard: (title: string, details: string) => void
  onDeleteCard: (cardId: string) => void
  onRenameColumn: (title: string) => void
}

export function Column({ column, onAddCard, onDeleteCard, onRenameColumn }: ColumnProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(column.title)
  const [showAddModal, setShowAddModal] = useState(false)

  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  function commitRename() {
    const trimmed = editValue.trim()
    if (trimmed && trimmed !== column.title) {
      onRenameColumn(trimmed)
    } else {
      setEditValue(column.title)
    }
    setIsEditing(false)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') commitRename()
    if (e.key === 'Escape') {
      setEditValue(column.title)
      setIsEditing(false)
    }
  }

  return (
    <>
      <div className="flex flex-col min-w-[272px] w-68 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex-shrink-0">
        {/* Yellow accent bar */}
        <div className="h-1 bg-[#ecad0a]" />

        {/* Column header */}
        <div className="px-3 pt-3 pb-2 flex items-center justify-between">
          {isEditing ? (
            <input
              autoFocus
              value={editValue}
              onChange={e => setEditValue(e.target.value)}
              onBlur={commitRename}
              onKeyDown={handleKeyDown}
              className="flex-1 text-sm font-semibold text-[#032147] bg-transparent border-b border-[#209dd7] outline-none py-0.5 min-w-0"
            />
          ) : (
            <button
              onClick={() => {
                setEditValue(column.title)
                setIsEditing(true)
              }}
              className="flex-1 text-left text-sm font-semibold text-[#032147] hover:text-[#209dd7] transition-colors truncate"
              aria-label={`Rename column: ${column.title}`}
            >
              {column.title}
            </button>
          )}
          <span className="ml-2 text-xs text-[#888888] flex-shrink-0 tabular-nums">
            {column.cards.length}
          </span>
        </div>

        {/* Cards area */}
        <SortableContext items={column.cards.map(c => c.id)} strategy={verticalListSortingStrategy}>
          <div
            ref={setNodeRef}
            className={`flex-1 flex flex-col gap-2 px-3 py-1 min-h-[80px] transition-colors ${isOver ? 'bg-blue-50' : ''}`}
          >
            {column.cards.map(card => (
              <Card
                key={card.id}
                card={card}
                columnId={column.id}
                onDelete={() => onDeleteCard(card.id)}
              />
            ))}
          </div>
        </SortableContext>

        {/* Add card button */}
        <div className="px-3 pb-3 pt-1">
          <button
            onClick={() => setShowAddModal(true)}
            className="w-full flex items-center gap-1.5 text-xs text-[#209dd7] hover:text-[#032147] transition-colors py-1.5 px-2 rounded-lg hover:bg-blue-50"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            Add card
          </button>
        </div>
      </div>

      {showAddModal && (
        <AddCardModal
          columnTitle={column.title}
          onAdd={onAddCard}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </>
  )
}
