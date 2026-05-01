import TaskItem from "./TaskItem";
import type { Task } from "../../../domain/task/task.type"

type Props = {
  tasks: Task[];
  onComplete: (id: string) => void;
}

export default function TaskList({ tasks, onComplete }: Props) {
  if (tasks.length === 0) {
    return (
      <div
        className="py-12 text-center"
        role="status"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
          borderRadius: '16px',
          border: '2px dashed rgba(255, 255, 255, 0.3)',
          padding: '40px 20px',
        }}
      >
        <span style={{ fontSize: '40px', marginBottom: '12px', display: 'block' }}>📭</span>
        <p style={{ fontSize: '15px', color: 'rgba(255, 255, 255, 0.7)', margin: '0 0 8px 0' }}>
          No hay tareas registradas.
        </p>
        <p style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.5)', margin: '0' }}>
          ¡Crea una nueva tarea para comenzar!
        </p>
      </div>
    )
  }

  return (
    <ul aria-label="Lista de tareas" className="flex flex-col gap-4 list-none p-0 m-0">
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskItem task={task} onComplete={onComplete} />
        </li>
      ))}
    </ul>
  )
}
