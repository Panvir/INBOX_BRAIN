import { Filter, Search } from 'lucide-react'
import MessageCard from '../components/MessageCard.jsx'
import SummaryCard from '../components/SummaryCard.jsx'

function getTaskText(task) {
  return typeof task === 'string' ? task : task.text
}

function isTaskDone(task) {
  return typeof task === 'object' && Boolean(task.done)
}

export default function Dashboard({ messages, filter, setFilter, search, setSearch, onDeleteMessage, onToggleTask }) {
  const tasks = messages.flatMap((message) => message.tasks || [])
  const pendingTasks = tasks.filter((task) => !isTaskDone(task))
  const completedTasks = tasks.filter((task) => isTaskDone(task))
  const stats = {
    total: messages.length,
    high: messages.filter((message) => message.priority === 'High').length,
    tasks: pendingTasks.length,
    done: completedTasks.length
  }

  const filteredMessages = messages.filter((message) => {
    const matchesPriority = filter === 'All' || message.priority === filter
    const text = `${message.content} ${message.summary || ''} ${(message.tasks || []).map(getTaskText).join(' ')}`.toLowerCase()
    return matchesPriority && text.includes(search.toLowerCase())
  })

  return (
    <div className="space-y-6">
      <SummaryCard stats={stats} />

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-4">
          <div className="flex flex-col gap-3 rounded-lg border border-stone-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} aria-hidden="true" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search messages or tasks"
                className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 pl-10 pr-3 text-sm outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-stone-500" aria-hidden="true" />
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className="h-11 rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm font-medium text-stone-700 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
              >
                <option>All</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>

          {filteredMessages.length > 0 ? (
            <div className="space-y-4">
              {filteredMessages.map((message) => (
                <MessageCard
                  key={message.id}
                  message={message}
                  onDelete={onDeleteMessage}
                  onToggleTask={onToggleTask}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-stone-300 bg-white p-8 text-center text-sm text-stone-500">
              No messages match this view.
            </div>
          )}
        </div>

        <aside className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-stone-950">Recent tasks</h2>
          <div className="mt-4 space-y-3">
            {pendingTasks.slice(0, 8).map((task, index) => (
              <div key={`${getTaskText(task)}-${index}`} className="rounded-lg border border-stone-200 bg-stone-50 p-3 text-sm leading-6 text-stone-700">
                {getTaskText(task)}
              </div>
            ))}
            {pendingTasks.length === 0 && <p className="text-sm text-stone-500">Pending tasks will appear here.</p>}
          </div>
        </aside>
      </section>
    </div>
  )
}
