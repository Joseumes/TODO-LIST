import TaskForm from "../components/task/TaskForm"
import TaskList from "../components/task/TaskList"
import type {Task} from "../../domain/task/task.type"
import type {Student} from "../../domain/student/student.type"
import StudentInfo from "../components/student/StudentInfo"

type HomePageProps = {
  onLogout: () => void;
}

function HomePage({ onLogout }: HomePageProps) {
  const addTask = (title: string) => {}
  const onComplete = (id: string) => {}

  const student: Student = {
    id: '123',
    name: 'Alex Rivera',
    studentKey: '2026-1'
  }

  const tasks: Task[] = [
    {
      id: '1',
      title: 'Repasar matemática para el examen',
      completed: false,
      assignedto: '123',
      assignedtoName: 'Alex Rivera'
    },
    {
      id: '2',
      title: 'Enviar actividad de programación',
      completed: true,
      assignedto: '1234',
      assignedtoName: 'Equipo de estudio'
    }
  ]

  const students: Student[] = [
    {
      id: '123',
      name: 'Alex Rivera',
      studentKey: '2026-1'
    },
    {
      id: '1234',
      name: 'Equipo de estudio',
      studentKey: '2026-2'
    }
  ]

  return (
    <div className="flex flex-col min-h-screen" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <header
        aria-label="Encabezado de la aplicación"
        className="sticky top-0 z-10 px-6 py-4 md:px-8"
        style={{
          background: '#1f2937',
          borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span style={{ fontSize: '24px' }}></span>
            <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.01em', margin: 0 }}>
              TO DO App
            </h1>
          </div>
          <button
            onClick={onLogout}
            style={{
              background: '#ffffff',
              color: '#1f2937',
              borderRadius: '980px',
              padding: '8px 16px',
              fontSize: '13px',
              fontWeight: 500,
              border: '1px solid #d1d5db',
              cursor: 'pointer',
              letterSpacing: '-0.01em',
            }}
          >
            Cerrar Sesión
          </button>
        </div>
      </header>

      <main
        aria-label="Contenido principal"
        className="flex flex-col flex-1 gap-7 px-6 py-10 md:px-8 w-full max-w-2xl mx-auto box-border"
      >
        <StudentInfo
          student={student}
        />

        <section aria-label="Agregar tarea">
          <TaskForm addTask={addTask} students={students} />
        </section>

        <section aria-label="Tareas">
          <p
            className="mb-3"
            style={{
              fontSize: '11px',
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.7)',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
            }}
          >
            Lista de tareas
          </p>
          <TaskList tasks={tasks} onComplete={onComplete} />
        </section>
      </main>

      <footer
        aria-label="Pie de página"
        className="py-6 text-center"
        style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.6)' }}
      >
        UMES
      </footer>
    </div>
  )
}

export default HomePage
