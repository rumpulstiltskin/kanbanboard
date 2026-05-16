import { arrayMove } from '@dnd-kit/sortable'
import type { Card, Column } from '../types/kanban'

export function addCard(columns: Column[], columnId: string, card: Card): Column[] {
  return columns.map(col =>
    col.id === columnId ? { ...col, cards: [...col.cards, card] } : col
  )
}

export function deleteCard(columns: Column[], columnId: string, cardId: string): Column[] {
  return columns.map(col =>
    col.id === columnId ? { ...col, cards: col.cards.filter(c => c.id !== cardId) } : col
  )
}

export function renameColumn(columns: Column[], columnId: string, title: string): Column[] {
  return columns.map(col =>
    col.id === columnId ? { ...col, title } : col
  )
}

export function moveCard(
  columns: Column[],
  activeId: string,
  overId: string,
  sourceColumnId: string
): Column[] {
  const isOverColumn = columns.some(c => c.id === overId)
  const destColumnId = isOverColumn
    ? overId
    : (columns.find(c => c.cards.some(card => card.id === overId))?.id ?? sourceColumnId)

  const sourceIdx = columns.findIndex(c => c.id === sourceColumnId)
  const destIdx = columns.findIndex(c => c.id === destColumnId)
  if (sourceIdx === -1 || destIdx === -1) return columns

  const next = columns.map(col => ({ ...col, cards: [...col.cards] }))
  const card = next[sourceIdx].cards.find(c => c.id === activeId)
  if (!card) return columns

  if (sourceIdx === destIdx) {
    const oldIdx = next[sourceIdx].cards.findIndex(c => c.id === activeId)
    const newIdx = next[sourceIdx].cards.findIndex(c => c.id === overId)
    if (oldIdx !== -1 && newIdx !== -1 && oldIdx !== newIdx) {
      next[sourceIdx].cards = arrayMove(next[sourceIdx].cards, oldIdx, newIdx)
    }
  } else {
    next[sourceIdx].cards = next[sourceIdx].cards.filter(c => c.id !== activeId)
    const overCardIdx = next[destIdx].cards.findIndex(c => c.id === overId)
    if (overCardIdx === -1) {
      next[destIdx].cards.push(card)
    } else {
      next[destIdx].cards.splice(overCardIdx, 0, card)
    }
  }

  return next
}
