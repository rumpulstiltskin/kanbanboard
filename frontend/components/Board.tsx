'use client'

import { useState } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { Column } from './Column'
import { Card } from './Card'
import { seedColumns } from '../data/seed'
import { addCard, deleteCard, renameColumn, moveCard } from '../lib/board'
import type { Card as CardType } from '../types/kanban'

export function Board() {
  const [columns, setColumns] = useState(seedColumns)
  const [activeCard, setActiveCard] = useState<CardType | null>(null)
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  )

  function handleDragStart(event: DragStartEvent) {
    const id = String(event.active.id)
    const columnId = event.active.data.current?.columnId as string | undefined
    const card = columns.flatMap(c => c.cards).find(c => c.id === id) ?? null
    setActiveCard(card)
    setActiveColumnId(columnId ?? null)
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    setActiveCard(null)
    setActiveColumnId(null)

    if (!over || active.id === over.id) return

    const sourceColumnId = active.data.current?.columnId as string | undefined
    if (!sourceColumnId) return

    setColumns(prev => moveCard(prev, String(active.id), String(over.id), sourceColumnId))
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-[#032147] px-6 py-4 flex items-center gap-3 flex-shrink-0">
        <div className="w-1 h-6 bg-[#ecad0a] rounded-full" />
        <h1 className="text-lg font-semibold text-white tracking-tight">Kanban Board</h1>
      </header>

      <main className="flex-1 overflow-x-auto p-6">
        <DndContext
          id="kanban-board"
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 items-start">
            {columns.map(col => (
              <Column
                key={col.id}
                column={col}
                onAddCard={(title, details) =>
                  setColumns(prev =>
                    addCard(prev, col.id, { id: crypto.randomUUID(), title, details })
                  )
                }
                onDeleteCard={cardId =>
                  setColumns(prev => deleteCard(prev, col.id, cardId))
                }
                onRenameColumn={title =>
                  setColumns(prev => renameColumn(prev, col.id, title))
                }
              />
            ))}
          </div>

          <DragOverlay>
            {activeCard && activeColumnId && (
              <div className="rotate-2 opacity-90 pointer-events-none">
                <Card
                  card={activeCard}
                  columnId={activeColumnId}
                  onDelete={() => {}}
                  isDragging
                />
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </main>
    </div>
  )
}
