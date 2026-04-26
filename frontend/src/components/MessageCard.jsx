import { CalendarClock, Check, ListChecks, Trash2, Undo2 } from 'lucide-react'

const priorityStyles = {
  High: 'border-rose-200 bg-rose-50 text-rose-700',
  Medium: 'border-amber-200 bg-amber-50 text-amber-700',
  Low: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  'Not analyzed': 'border-stone-200 bg-stone-50 text-stone-500'
}

function getTaskText(task) {
  return typeof task === 'string' ? task : task.text
}

function isTaskDone(task) {
  return typeof task === 'object' && Boolean(task.done)
}

export default function MessageCard({ message, onDelete, onToggleTask }) {
  const priority = message.priority || 'Not analyzed'
  const tasks = Array.isArray(message.tasks) ? message.tasks : []

  return (
    <article className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-stone-500">Message</p>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-stone-800">{message.content}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${priorityStyles[priority]}`}>
            {priority}
          </span>
          <button
            type="button"
            onClick={() => onDelete(message.id)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 transition hover:bg-rose-100"
            title="Delete message"
          >
            <Trash2 size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      {message.summary && (
        <div className="mt-4 rounded-lg border border-sky-100 bg-sky-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">Summary</p>
          <p className="mt-1 text-sm leading-6 text-sky-950">{message.summary}</p>
        </div>
      )}

      {tasks.length > 0 && (
        <div className="mt-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-stone-800">
            <ListChecks size={17} aria-hidden="true" />
            Tasks
          </div>
          <ul className="space-y-2">
            {tasks.map((task, index) => (
              <li
                key={`${getTaskText(task)}-${index}`}
                className={`flex items-start justify-between gap-3 rounded-lg border px-3 py-2 text-sm ${
                  isTaskDone(task)
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-stone-200 bg-stone-50 text-stone-700'
                }`}
              >
                <span className={isTaskDone(task) ? 'line-through decoration-emerald-500' : ''}>{getTaskText(task)}</span>
                <button
                  type="button"
                  onClick={() => onToggleTask(message.id, index)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold transition ${
                    isTaskDone(task)
                      ? 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                      : 'border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-100'
                  }`}
                >
                  {isTaskDone(task) ? <Undo2 size={13} aria-hidden="true" /> : <Check size={13} aria-hidden="true" />}
                  {isTaskDone(task) ? 'Undo' : 'Done'}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {message.created_at && (
        <div className="mt-4 flex items-center gap-2 text-xs text-stone-500">
          <CalendarClock size={14} aria-hidden="true" />
          {new Date(message.created_at).toLocaleString()}
        </div>
      )}
    </article>
  )
}
