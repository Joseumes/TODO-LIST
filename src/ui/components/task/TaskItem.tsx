import type { Task } from "../../../domain/task/task.type"

type Props = {
  task: Task;
  onComplete: (id: string) => void;
}

export default function TaskItem({ task, onComplete }: Props) {
  return (
    <article
      className="flex items-center justify-between gap-4 p-5"
      style={{
        background: task.completed 
          ? '#f3f4f6'
          : '#ffffff',
        borderRadius: '16px',
        boxShadow: task.completed 
          ? '0 2px 8px rgba(0, 0, 0, 0.04)'
          : '0 6px 18px rgba(0, 0, 0, 0.1)',
        borderLeft: task.completed ? '4px solid #d1d5db' : '4px solid #10b981',
        opacity: task.completed ? 0.85 : 1,
      }}
    >
      <div className="flex flex-col items-start gap-1 min-w-0 flex-1">
        <span
          className="truncate w-full"
          style={{
            fontSize: '15px',
            fontWeight: 600,
            color: task.completed ? '#9ca3af' : '#1f2937',
            textDecoration: task.completed ? 'line-through' : 'none',
          }}
        >
          {task.title}
        </span>
        <span style={{ fontSize: '13px', color: '#9ca3af', fontWeight: 500 }}>
          👤 {task.assignedtoName}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onComplete(task.id)}
        disabled={task.completed}
        aria-label={`Marcar "${task.title}" como completada`}
        aria-disabled={task.completed}
        className="shrink-0"
        style={{
          background: task.completed ? '#d1d5db' : '#10b981',
          color: task.completed ? '#6b7280' : '#ffffff',
          borderRadius: '10px',
          padding: '7px 16px',
          fontSize: '13px',
          fontWeight: 600,
          border: 'none',
          cursor: task.completed ? 'not-allowed' : 'pointer',
          opacity: task.completed ? 0.6 : 1,
          letterSpacing: '-0.01em',
          whiteSpace: 'nowrap',
        }}
      >
        {task.completed ? '✓ Hecho' : 'Completar'}
      </button>
    </article>
  )
}
