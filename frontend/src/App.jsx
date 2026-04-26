import { useEffect, useMemo, useState } from 'react'
import { BarChart3, Brain, MessageSquarePlus, RefreshCw } from 'lucide-react'
import { addMessage, analyzeMessage, deleteMessage, getMessages, toggleTask, uploadFile } from './api/api.js'
import AddMessage from './pages/AddMessage.jsx'
import Dashboard from './pages/Dashboard.jsx'

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'add', label: 'Add Message', icon: MessageSquarePlus }
]

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [messages, setMessages] = useState([])
  const [content, setContent] = useState('')
  const [result, setResult] = useState(null)
  const [uploadResult, setUploadResult] = useState(null)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')

  async function loadMessages() {
    setRefreshing(true)
    try {
      setMessages(await getMessages())
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setRefreshing(false)
    }
  }

  useEffect(() => {
    let ignore = false

    getMessages()
      .then((data) => {
        if (!ignore) setMessages(data)
      })
      .catch((requestError) => {
        if (!ignore) setError(requestError.message)
      })

    return () => {
      ignore = true
    }
  }, [])

  const sortedMessages = useMemo(
    () => [...messages].sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)),
    [messages]
  )

  async function handleAnalyze() {
    setLoading(true)
    setError('')
    try {
      const data = await analyzeMessage(content)
      setResult(data)
      setMessages((current) => [data, ...current])
      setContent('')
      setActiveTab('add')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleSave() {
    setLoading(true)
    setError('')
    try {
      const data = await addMessage(content)
      setMessages((current) => [data, ...current])
      setContent('')
      setResult(null)
      setActiveTab('dashboard')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleUpload(file) {
    setUploading(true)
    setError('')
    try {
      setUploadResult(await uploadFile(file))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setUploading(false)
    }
  }

  async function handleDeleteMessage(id) {
    setError('')
    try {
      await deleteMessage(id)
      setMessages((current) => current.filter((message) => message.id !== id))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function handleToggleTask(id, taskIndex) {
    setError('')
    try {
      const updatedMessage = await toggleTask(id, taskIndex)
      setMessages((current) =>
        current.map((message) => (message.id === updatedMessage.id ? updatedMessage : message))
      )
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <main className="min-h-screen bg-[#f6f7f2] text-stone-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-4 border-b border-stone-200 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-stone-950 text-white shadow-sm">
              <Brain size={23} aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-normal text-stone-950">Inbox Brain</h1>
              <p className="text-sm text-stone-500">AI summaries, priority, and task extraction.</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <nav className="inline-flex rounded-lg border border-stone-200 bg-white p-1 shadow-sm">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex h-10 items-center justify-center gap-2 rounded-md px-3 text-sm font-semibold transition ${
                    activeTab === id ? 'bg-stone-950 text-white' : 'text-stone-600 hover:bg-stone-100'
                  }`}
                  type="button"
                >
                  <Icon size={17} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </nav>
            <button
              onClick={loadMessages}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-stone-200 bg-white px-4 text-sm font-semibold text-stone-700 shadow-sm transition hover:bg-stone-50"
              type="button"
            >
              <RefreshCw className={refreshing ? 'animate-spin' : ''} size={17} aria-hidden="true" />
              Refresh
            </button>
          </div>
        </header>

        {activeTab === 'dashboard' ? (
          <Dashboard
            messages={sortedMessages}
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
            onDeleteMessage={handleDeleteMessage}
            onToggleTask={handleToggleTask}
          />
        ) : (
          <AddMessage
            content={content}
            setContent={setContent}
            result={result}
            error={error}
            uploadResult={uploadResult}
            loading={loading}
            uploading={uploading}
            onAnalyze={handleAnalyze}
            onSave={handleSave}
            onUpload={handleUpload}
          />
        )}
      </div>
    </main>
  )
}

export default App
