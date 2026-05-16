import { describe, it, expect } from 'vitest'
import { addCard, deleteCard, renameColumn } from '../../lib/board'
import { seedColumns } from '../../data/seed'

const col1 = () => seedColumns.find(c => c.id === 'col-1')!
const col2 = () => seedColumns.find(c => c.id === 'col-2')!

describe('addCard', () => {
  it('adds a card to the correct column', () => {
    const card = { id: 'new', title: 'New task', details: 'Some details' }
    const result = addCard(seedColumns, 'col-1', card)
    expect(result.find(c => c.id === 'col-1')!.cards).toContainEqual(card)
  })

  it('appends to the end of the column', () => {
    const card = { id: 'last', title: 'Last', details: '' }
    const result = addCard(seedColumns, 'col-1', card)
    const cards = result.find(c => c.id === 'col-1')!.cards
    expect(cards[cards.length - 1]).toEqual(card)
  })

  it('does not affect other columns', () => {
    const card = { id: 'x', title: 'X', details: '' }
    const result = addCard(seedColumns, 'col-1', card)
    expect(result.find(c => c.id === 'col-2')!.cards).toEqual(col2().cards)
  })

  it('does not mutate the original array', () => {
    const before = col1().cards.length
    addCard(seedColumns, 'col-1', { id: 'y', title: 'Y', details: '' })
    expect(col1().cards.length).toBe(before)
  })
})

describe('deleteCard', () => {
  it('removes the card from the correct column', () => {
    const result = deleteCard(seedColumns, 'col-1', 'card-1')
    expect(result.find(c => c.id === 'col-1')!.cards.map(c => c.id)).not.toContain('card-1')
  })

  it('does not remove cards from other columns', () => {
    const result = deleteCard(seedColumns, 'col-1', 'card-1')
    expect(result.find(c => c.id === 'col-2')!.cards.length).toBe(col2().cards.length)
  })

  it('leaves remaining cards in place', () => {
    const result = deleteCard(seedColumns, 'col-1', 'card-1')
    const remaining = result.find(c => c.id === 'col-1')!.cards
    expect(remaining.map(c => c.id)).toEqual(['card-2', 'card-3'])
  })

  it('handles deleting a non-existent card gracefully', () => {
    const result = deleteCard(seedColumns, 'col-1', 'no-such-card')
    expect(result.find(c => c.id === 'col-1')!.cards.length).toBe(col1().cards.length)
  })
})

describe('renameColumn', () => {
  it('updates the column title', () => {
    const result = renameColumn(seedColumns, 'col-1', 'Sprint 1')
    expect(result.find(c => c.id === 'col-1')!.title).toBe('Sprint 1')
  })

  it('does not affect other column titles', () => {
    const result = renameColumn(seedColumns, 'col-1', 'Sprint 1')
    expect(result.find(c => c.id === 'col-2')!.title).toBe(col2().title)
  })

  it('does not mutate original columns', () => {
    const original = col1().title
    renameColumn(seedColumns, 'col-1', 'Changed')
    expect(col1().title).toBe(original)
  })
})
