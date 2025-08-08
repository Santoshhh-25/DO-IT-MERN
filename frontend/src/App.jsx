import { useEffect, useState } from 'react'
import axios from 'axios';

import './App.css'
import { CreateTodo } from './components/CreateTodo'
import { Todos } from './components/Todos'
function App() {
  const [todos, setTodos] = useState([]);
  useEffect(() => {
    fetch("http://localhost:5000/todos")
      .then(async function (res) {
        const json = await res.json();
        setTodos(json.todoResponse);
      })
  }, []);

  const addTodo = (newTodo) => {
    setTodos([...todos, newTodo])
  }

  const handleMarkAsCompleted = (id) => {
    axios.put("http://localhost:5000/completed", { _id: id })
      .then(() => {
        setTodos(todos.map(todo => {
          if (todo._id === id) {
            return { ...todo, completed: true };
          }
          return todo;
        }))
        alert("Todo marked as completed!");
      })
      .catch(error => {
        console.error("There was an error marking the todo as completed!", error);
        alert("Failed to mark todo as completed.");
      });
  }

  const handleDeleteTodo = (id) => {
    axios.delete(`http://localhost:5000/todo/${id}`)
      .then(() => {
        setTodos(todos.filter(todo => todo._id !== id));
        alert("Todo Deleted!");
      })
      .catch(error => {
        console.error("There was an error deleting the todo!", error);
        alert("Failed to delete todo.");
      });
  }

  return (
    <main>
      <header className="app-header">
        <h1>DO-IT</h1>
      </header>
      <CreateTodo onTodoAdded={addTodo} />
      <Todos
        todos={todos}
        onMarkAsCompleted={handleMarkAsCompleted}
        onDelete={handleDeleteTodo}
      ></Todos>
    </main >

  )
}

export default App
