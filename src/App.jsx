import { useState } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  const addTask = () => {
    if (task.trim() === '') return

    setTasks([
      ...tasks,
      {
        text: task,
        completed: false
      }
    ])

    setTask('')
  }

  const toggleTask = (index) => {
    setTasks(
      tasks.map((task, i) =>
        i === index
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  return (
    <div className="container">
      <h1>Трекер завдань</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Введіть завдання"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Додати</button>
      </div>

      <ul>
        {tasks.map((task, index) => (
          <li
            key={index}
            onClick={() => toggleTask(index)}
            className={task.completed ? 'completed' : ''}
          >
            {task.text}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App