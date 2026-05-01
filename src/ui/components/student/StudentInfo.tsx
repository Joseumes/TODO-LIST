import type { Student } from "../../../domain/student/student.type"

type Props = {
  student: Student;
}

export default function StudentInfo({ student }: Props) {
  return (
    <section
      aria-label="Información del estudiante"
      className="p-6"
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%)',
        borderRadius: '20px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
      }}
    >
      <div className="flex items-center gap-4">
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '28px',
            fontWeight: 700,
            color: '#ffffff',
            flexShrink: 0,
          }}
        >
          {student.name.charAt(0).toUpperCase()}
        </div>
        <dl className="flex flex-col gap-2 flex-1">
          <div>
            <dt style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Estudiante</dt>
            <dd style={{ fontSize: '18px', fontWeight: 700, color: '#1f2937', margin: '2px 0 0 0' }}>
              {student.name}
            </dd>
          </div>
          <div>
            <dt style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Matrícula</dt>
            <dd style={{ fontSize: '14px', fontWeight: 500, color: '#667eea', margin: '2px 0 0 0' }}>
              {student.studentKey}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
