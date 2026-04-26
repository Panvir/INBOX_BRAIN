import { AlertTriangle, CheckCircle2, Inbox, ListTodo } from 'lucide-react'

const cards = [
  {
    key: 'total',
    label: 'Total messages',
    icon: Inbox,
    tone: 'bg-sky-50 text-sky-700 border-sky-100'
  },
  {
    key: 'high',
    label: 'High priority',
    icon: AlertTriangle,
    tone: 'bg-rose-50 text-rose-700 border-rose-100'
  },
  {
    key: 'tasks',
    label: 'Open tasks',
    icon: ListTodo,
    tone: 'bg-amber-50 text-amber-700 border-amber-100'
  },
  {
    key: 'done',
    label: 'Completed',
    icon: CheckCircle2,
    tone: 'bg-emerald-50 text-emerald-700 border-emerald-100'
  }
]

export default function SummaryCard({ stats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ key, label, icon: Icon, tone }) => (
        <article key={key} className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-stone-500">{label}</p>
              <p className="mt-2 text-3xl font-semibold text-stone-950">{stats[key]}</p>
            </div>
            <div className={`flex h-11 w-11 items-center justify-center rounded-lg border ${tone}`}>
              <Icon size={21} aria-hidden="true" />
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
