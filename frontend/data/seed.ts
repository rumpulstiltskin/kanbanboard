import type { Column } from '../types/kanban'

export const seedColumns: Column[] = [
  {
    id: 'col-1',
    title: 'Backlog',
    cards: [
      { id: 'card-1', title: 'User authentication', details: 'Implement OAuth2 login with Google and GitHub providers.' },
      { id: 'card-2', title: 'Dark mode support', details: 'Add theme toggle and persist preference in localStorage.' },
      { id: 'card-3', title: 'Mobile responsive layout', details: 'Ensure all pages work on screens smaller than 768px.' },
    ],
  },
  {
    id: 'col-2',
    title: 'In Progress',
    cards: [
      { id: 'card-4', title: 'Dashboard redesign', details: 'Revamp analytics dashboard with new chart components.' },
      { id: 'card-5', title: 'API rate limiting', details: 'Add per-user rate limits to all public endpoints.' },
    ],
  },
  {
    id: 'col-3',
    title: 'In Review',
    cards: [
      { id: 'card-6', title: 'Search functionality', details: 'Full-text search across projects and tasks.' },
      { id: 'card-7', title: 'Email notifications', details: 'Send digests when cards are moved to Done.' },
    ],
  },
  {
    id: 'col-4',
    title: 'Done',
    cards: [
      { id: 'card-8', title: 'Project setup', details: 'Scaffold Next.js app with TypeScript and Tailwind.' },
      { id: 'card-9', title: 'CI pipeline', details: 'Configure GitHub Actions for lint, test, and build.' },
    ],
  },
  {
    id: 'col-5',
    title: 'Blocked',
    cards: [
      { id: 'card-10', title: 'Payment integration', details: 'Waiting on Stripe approval for production credentials.' },
    ],
  },
]
