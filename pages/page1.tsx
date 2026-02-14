import TaskCounter from '../components/TaskCounter'
import InfoMessage from '../components/InfoMessage'

export default function Page1() {
  return (
    <div>
      <h2>Add Tasks Preview</h2>

      <TaskCounter />

      <InfoMessage text="This page previews adding tasks using react state" />
    </div>
  )
}