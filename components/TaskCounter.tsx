import {useState} from 'react'

// keeps track of how many tasks are added
export default function TaskCounter() {
  const [tasks, setTasks] = useState(0)

  return (
    <div>
      <p>Tasks added: {tasks}</p>

      {/* button click updates state */}
      <button onClick={() => setTasks(tasks + 1)}>
        Add task
      </button>
    </div>
  )
}