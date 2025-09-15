import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes,Route,Link } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import TodoList from './components/TodoList'
import TodoForm from './components/TodoForm'

function App() {
  const [todos, setTodos] = useState([]);

  // CREATE
  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text }]);
  };

  // UPDATE
  const updateTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  // DELETE
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <>
    <nav>
      <Link to="/" >Home</Link> |  {" "}
      <Link to="/about" >About</Link>
    </nav>
      <Routes>
        <Route path='/' element={<Home/>}/> 
        <Route path='/about' element={<About/>}/> 
      </Routes>
      <div style={{ padding: "20px" }}>
      <h1>✅ React CRUD Example</h1>
      <TodoForm onSubmit={addTodo} />
      <TodoList todos={todos} onUpdate={updateTodo} onDelete={deleteTodo} />
    </div>
    </>
  )
}

export default App
