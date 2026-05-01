import { useState } from 'react'
import { Student } from '../../../domain/student/student.type';

type Props = {
  addTask: (title: string) => void;
  students: Student[];
}

export default function TaskForm({ addTask, students }: Props) {
  const [title, setTitle] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');

  const addTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title.trim());
    setTitle('');
    setSelectedStudent('');
  }

  return (
    <form
      onSubmit={addTaskSubmit}
      aria-label="Formulario para agregar tarea"
      className="flex flex-col gap-4 sm:flex-row sm:items-end"
      style={{
        background: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
        padding: '24px',
      }}
    >
      <div className="flex flex-col gap-2 flex-1">
        <label
          htmlFor="task-title"
          style={{ fontSize: '13px', fontWeight: 500, color: '#1f2937' }}
        >
          Detalle de tarea
        </label>
        <input
          id="task-title"
          type="text"
          value={title}
          placeholder="Escribe el detalle de la tarea"
          onChange={(e) => setTitle(e.target.value)}
          className="apple-input w-full"
          style={{
            borderRadius: '8px',
            border: '2px solid #e5e7eb',
            padding: '8px 12px',
            fontSize: '15px',
            color: '#1f2937',
            background: '#f9fafb',
          }}
        />
      </div>

      <div className="flex flex-col gap-2 flex-1">
        <label
          htmlFor="task-student"
          style={{ fontSize: '13px', fontWeight: 500, color: '#1f2937' }}
        >
          Estudiante asignado
        </label>
        <select
          id="task-student"
          value={selectedStudent}
          onChange={(e) => setSelectedStudent(e.target.value)}
          className="apple-input w-full"
          style={{
            borderRadius: '8px',
            border: '2px solid #e5e7eb',
            padding: '8px 12px',
            fontSize: '15px',
            color: selectedStudent ? '#1f2937' : '#9ca3af',
            background: '#f9fafb',
            appearance: 'none',
            cursor: 'pointer',
          }}
        >
          <option value="" disabled style={{ color: '#9ca3af' }}>Seleccionar estudiante</option>
          {students.map((student) => (
            <option key={student.id} value={student.id} style={{ color: '#1f2937' }}>
              {student.name}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={!title.trim()}
        aria-disabled={!title.trim()}
        className="shrink-0"
        style={{
          background: title.trim() ? '#10b981' : '#e5e7eb',
          color: title.trim() ? '#ffffff' : '#9ca3af',
          borderRadius: '12px',
          padding: '10px 24px',
          fontSize: '14px',
          fontWeight: 600,
          border: 'none',
          cursor: title.trim() ? 'pointer' : 'not-allowed',
          letterSpacing: '-0.01em',
          whiteSpace: 'nowrap',
        }}
      >
        Guardar
      </button>
    </form>
  )
}
