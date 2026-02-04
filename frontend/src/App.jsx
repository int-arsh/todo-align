import { useState, useEffect } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import TodoList from './components/TodoList'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [showLogin, setShowLogin] = useState(true)

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
  }, [token])

  const handleLogout = () => {
    setToken(null)
    localStorage.removeItem('token')
  }

  if (!token) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {showLogin ? (
          <Login setToken={setToken} setShowLogin={setShowLogin} />
        ) : (
          <Register setToken={setToken} setShowLogin={setShowLogin} />
        )}
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      <TodoList token={token} onLogout={handleLogout} />
    </div>
  )
}

export default App
