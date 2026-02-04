import { useState } from 'react'

function TodoItem({ todo, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(todo.title)
  const [description, setDescription] = useState(todo.description)

  const handleSave = () => {
    onUpdate(todo._id, { title, description })
    setIsEditing(false)
  }

  const toggleStatus = () => {
    const newStatus = todo.status === 'pending' ? 'completed' : 'pending'
    onUpdate(todo._id, { status: newStatus })
  }

  if (isEditing) {
    return (
      <div style={{ backgroundColor: 'white', padding: '16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '4px', marginBottom: '8px' }}
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '4px', marginBottom: '8px' }}
          rows="2"
        />
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={handleSave}
            style={{ backgroundColor: '#10b981', color: 'white', padding: '6px 12px', borderRadius: '4px', border: 'none' }}
          >
            Save
          </button>
          <button
            onClick={() => setIsEditing(false)}
            style={{ backgroundColor: '#6b7280', color: 'white', padding: '6px 12px', borderRadius: '4px', border: 'none' }}
          >
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ backgroundColor: 'white', padding: '16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="checkbox"
            checked={todo.status === 'completed'}
            onChange={toggleStatus}
            style={{ width: '20px', height: '20px' }}
          />
          <h3 style={{ fontSize: '18px', fontWeight: '600', textDecoration: todo.status === 'completed' ? 'line-through' : 'none', color: todo.status === 'completed' ? '#6b7280' : 'black' }}>
            {todo.title}
          </h3>
        </div>
        <p style={{ color: '#4b5563', marginLeft: '28px' }}>{todo.description}</p>
        <p style={{ fontSize: '12px', color: '#9ca3af', marginLeft: '28px', marginTop: '4px' }}>
          {todo.status === 'pending' ? 'Pending' : 'Completed'}
        </p>
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={() => setIsEditing(true)}
          style={{ backgroundColor: '#3b82f6', color: 'white', padding: '6px 12px', borderRadius: '4px', border: 'none' }}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(todo._id)}
          style={{ backgroundColor: '#ef4444', color: 'white', padding: '6px 12px', borderRadius: '4px', border: 'none' }}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default TodoItem
