import { useState, useEffect } from 'react'
import './App.css'
import TodoList from './components/TodoList'
import TodoForm from './components/TodoForm'
import { getTodos, createTodo, updateTodo, deleteTodo } from './services/api'

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getTodos()
      setTodos(data)
    } catch (err) {
      setError('Failed to fetch todos. Please check if the backend is running.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddTodo = async (todoData) => {
    try {
      const newTodo = await createTodo(todoData)
      setTodos([...todos, newTodo])
    } catch (err) {
      setError('Failed to create todo')
      console.error(err)
    }
  }

  const handleToggleTodo = async (id, completed) => {
    try {
      const updatedTodo = await updateTodo(id, { completed: !completed })
      setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo))
    } catch (err) {
      setError('Failed to update todo')
      console.error(err)
    }
  }

  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodo(id)
      setTodos(todos.filter(todo => todo.id !== id))
    } catch (err) {
      setError('Failed to delete todo')
      console.error(err)
    }
  }

  return (
    <div className="app">
      <div className="container">
        <h1>📝 Todo App</h1>
        {error && <div className="error">{error}</div>}
        <TodoForm onSubmit={handleAddTodo} />
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <TodoList
            todos={todos}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
          />
        )}
      </div>
    </div>
  )
}

export default App
