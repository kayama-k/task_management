import { describeDueDate, type DueStatus } from '../dueDate.ts'
import type { Card } from '../types.ts'

const BADGE_COLORS: Record<DueStatus, string> = {
  overdue: 'bg-overdue text-overdue-ink',
  soon: 'bg-soon text-soon-ink',
  upcoming: 'bg-badge text-ink',
}

function CardItem({ card }: { card: Card }) {
  const due = card.dueAt ? describeDueDate(card.dueAt) : null

  return (
    <li className="rounded-md bg-white px-2.5 py-2 text-sm shadow-[0_1px_0_rgba(9,30,66,0.25)]">
      <div className="break-words whitespace-pre-wrap">{card.title}</div>
      {card.description && (
        <div className="mt-1 text-xs break-words whitespace-pre-wrap text-sub">
          {card.description}
        </div>
      )}
      {due && (
        <div className={`mt-1.5 inline-block rounded px-1.5 py-0.5 text-xs ${BADGE_COLORS[due.status]}`}>
          🕒 {due.label}
        </div>
      )}
    </li>
  )
}

export default CardItem
