import { FileUp, Loader2, Send, Sparkles } from 'lucide-react'

function getTaskText(task) {
  return typeof task === 'string' ? task : task.text
}

export default function AddMessage({
  content,
  setContent,
  result,
  error,
  uploadResult,
  loading,
  uploading,
  onAnalyze,
  onSave,
  onUpload
}) {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
      <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-stone-950">Add message</h2>
            <p className="mt-1 text-sm text-stone-500">Emails, chat notes, client updates, or reminders.</p>
          </div>
          <Sparkles className="text-sky-600" size={22} aria-hidden="true" />
        </div>

        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Client meeting delayed. Need to reschedule and update report."
          className="mt-5 min-h-48 w-full resize-y rounded-lg border border-stone-200 bg-stone-50 p-4 text-sm leading-6 text-stone-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
        />

        {error && <p className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={onAnalyze}
            disabled={loading || !content.trim()}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-stone-950 px-4 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:bg-stone-300"
          >
            {loading ? <Loader2 className="animate-spin" size={18} aria-hidden="true" /> : <Sparkles size={18} aria-hidden="true" />}
            Generate Insights
          </button>
          <button
            onClick={onSave}
            disabled={loading || !content.trim()}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-stone-200 bg-white px-4 text-sm font-semibold text-stone-800 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:text-stone-300"
          >
            <Send size={18} aria-hidden="true" />
            Save Raw Message
          </button>
        </div>
      </section>

      <aside className="space-y-6">
        <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-stone-950">Insights view</h2>
          {result ? (
            <div className="mt-4 space-y-4">
              <div className="rounded-lg border border-sky-100 bg-sky-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">Summary</p>
                <p className="mt-1 text-sm leading-6 text-sky-950">{result.summary}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-stone-800">Task list</p>
                <ul className="mt-2 space-y-2">
                  {result.tasks.map((task, index) => (
                    <li key={`${getTaskText(task)}-${index}`} className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-700">
                      {getTaskText(task)}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="inline-flex rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-semibold text-stone-800">
                Priority: {result.priority}
              </span>
            </div>
          ) : (
            <p className="mt-4 text-sm leading-6 text-stone-500">Generated summaries and tasks will appear here.</p>
          )}
        </section>

        <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <FileUp className="text-emerald-600" size={20} aria-hidden="true" />
            <h2 className="text-lg font-semibold text-stone-950">Upload file</h2>
          </div>
          <input
            type="file"
            accept=".pdf,image/*"
            onChange={(event) => event.target.files?.[0] && onUpload(event.target.files[0])}
            className="mt-4 block w-full text-sm text-stone-700 file:mr-4 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-emerald-700 hover:file:bg-emerald-100"
          />
          {uploading && <p className="mt-3 text-sm text-stone-500">Uploading...</p>}
          {uploadResult && (
            <a className="mt-3 block break-all text-sm font-medium text-sky-700 hover:text-sky-900" href={uploadResult.url} target="_blank" rel="noreferrer">
              {uploadResult.originalName}
            </a>
          )}
        </section>
      </aside>
    </div>
  )
}
