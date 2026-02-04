import { useState, useEffect } from 'react'
import TodoItem from './TodoItem'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function TodoList({ token, onLogout }) {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    try {
      const response = await fetch(`${API_URL}/todos`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (response.ok) {
        const data = await response.json()
        setTodos(data)
      }
    } catch (err) {
      setError('Failed to load todos')
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!title.trim()) return

    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/todos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title, description })
      })

      if (response.ok) {
        setTitle('')
        setDescription('')
        fetchTodos()
      }
    } catch (err) {
      setError('Failed to create todo')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async (id, updates) => {
    try {
      const response = await fetch(`${API_URL}/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updates)
      })

      if (response.ok) {
        fetchTodos()
      }
    } catch (err) {
      setError('Failed to update todo')
    }
  }

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/todos/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })

      if (response.ok) {
        fetchTodos()
      }
    } catch (err) {
      setError('Failed to delete todo')
    }
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'all') return true
    if (filter === 'pending') return todo.status === 'pending'
    if (filter === 'completed') return todo.status === 'completed'
    return true
  })

  const pendingCount = todos.filter(t => t.status === 'pending').length
  const completedCount = todos.filter(t => t.status === 'completed').length

  return (
    <div style={{ maxWidth: '896px', margin: '0 auto', padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '30px', fontWeight: 'bold' }}>My Todos</h1>
        <button
          onClick={onLogout}
          style={{ backgroundColor: '#ef4444', color: 'white', padding: '8px 16px', borderRadius: '4px', border: 'none' }}
        >
          Logout
        </button>
      </div>

      <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', marginBottom: '24px' }}>
        <form onSubmit={handleCreate}>
          <div style={{ marginBottom: '16px' }}>
            <input
              type="text"
              placeholder="Todo title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '4px' }}
              required
            />
          </div>
          <div style={{ marginBottom: '16px' }}>
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '4px' }}
              rows="3"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{ backgroundColor: loading ? '#9ca3af' : '#3b82f6', color: 'white', padding: '8px 16px', borderRadius: '4px', border: 'none' }}
          >
            {loading ? 'Adding...' : 'Add Todo'}
          </button>
        </form>
      </div>

      <div style={{ backgroundColor: 'white', padding: '16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setFilter('all')}
              style={{ padding: '6px 12px', borderRadius: '4px', border: 'none', backgroundColor: filter === 'all' ? '#3b82f6' : '#e5e7eb', color: filter === 'all' ? 'white' : 'black' }}
            >
              All ({todos.length})
            </button>
            <button
              onClick={() => setFilter('pending')}
              style={{ padding: '6px 12px', borderRadius: '4px', border: 'none', backgroundColor: filter === 'pending' ? '#3b82f6' : '#e5e7eb', color: filter === 'pending' ? 'white' : 'black' }}
            >
              Pending ({pendingCount})
            </button>
            <button
              onClick={() => setFilter('completed')}
              style={{ padding: '6px 12px', borderRadius: '4px', border: 'none', backgroundColor: filter === 'completed' ? '#3b82f6' : '#e5e7eb', color: filter === 'completed' ? 'white' : 'black' }}
            >
              Completed ({completedCount})
            </button>
          </div>
        </div>
      </div>

      {error && <p style={{ color: '#ef4444', marginBottom: '16px' }}>{error}</p>}

      {filteredTodos.length === 0 ? (
        <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', textAlign: 'center', color: '#6b7280' }}>
          No todos found
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredTodos.map(todo => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default TodoList
