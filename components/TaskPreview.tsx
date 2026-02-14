import {useState} from 'react'

// shows or hides a preview message
export default function TaskPreview() {
  const [show, setShow] = useState(false)

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? 'Hide tasks' : 'Show tasks'}
      </button>

      <div onClick={() => setShow(true)} style={{ cursor: 'pointer', display: 'inline-block', marginLeft: 12 }}></div>

      {/* conditional rendering */}
      {show && <p>Your tasks would appear here</p>}
    </div>
  )
}