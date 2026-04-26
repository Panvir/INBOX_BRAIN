const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options)
  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || 'Request failed')
  }

  return data
}

export function getMessages() {
  return request('/messages')
}

export function deleteMessage(id) {
  return request(`/messages/${id}`, {
    method: 'DELETE'
  })
}

export function toggleTask(id, taskIndex) {
  return request(`/messages/${id}/tasks/${taskIndex}`, {
    method: 'PATCH'
  })
}

export function addMessage(content) {
  return request('/message', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content })
  })
}

export function analyzeMessage(content) {
  return request('/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content })
  })
}

export function uploadFile(file) {
  const formData = new FormData()
  formData.append('file', file)

  return request('/upload', {
    method: 'POST',
    body: formData
  })
}
