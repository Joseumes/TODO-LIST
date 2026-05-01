import { useEffect, useState } from 'react';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onRegister: (name: string, studentKey: string) => Promise<void>;
}

export default function StudentRegisterDialog({
  isOpen,
  onClose,
  onRegister,
}: Props) {
  const [name, setName] = useState('');
  const [studentKey, setStudentKey] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onRegister(name.trim(), studentKey.trim());
    setName('');
    setStudentKey('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 flex items-end sm:items-center justify-center z-50 px-0 sm:px-4"
      role="presentation"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        background: 'rgba(0, 0, 0, 0.35)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="register-dialog-title"
        className="w-full sm:max-w-sm"
        style={{
          background: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: '20px 20px 0 0',
          padding: '32px 24px 40px',
          boxShadow: '0 -4px 40px rgba(0, 0, 0, 0.15)',
        }}
      >
        {/* Sheet handle on mobile */}
        <div
          className="mx-auto mb-6 sm:hidden"
          style={{
            width: '36px',
            height: '4px',
            borderRadius: '2px',
            background: 'rgba(0, 0, 0, 0.18)',
          }}
        />

        <div className="flex items-center justify-between mb-6">
          <h2
            id="register-dialog-title"
            style={{ fontSize: '20px', fontWeight: 600, color: '#1f2937', letterSpacing: '-0.02em' }}
          >
            Registrar estudiante
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar diálogo"
            className="flex items-center justify-center"
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              border: 'none',
              background: '#f3f4f6',
              color: '#9ca3af',
              fontSize: '16px',
              cursor: 'pointer',
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="register-name"
              style={{ fontSize: '13px', fontWeight: 500, color: '#1f2937' }}
            >
              Nombre
            </label>
            <input
              id="register-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ingresa el nombre"
              className="apple-input w-full"
              style={{
                borderRadius: '8px',
                border: '2px solid #e5e7eb',
                padding: '10px 12px',
                fontSize: '15px',
                color: '#1f2937',
                background: '#f9fafb',
              }}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="register-student-key"
              style={{ fontSize: '13px', fontWeight: 500, color: '#1f2937' }}
            >
              Matrícula
            </label>
            <input
              id="register-student-key"
              type="text"
              value={studentKey}
              onChange={(e) => setStudentKey(e.target.value)}
              placeholder="Ingresa la matrícula"
              className="apple-input w-full"
              style={{
                borderRadius: '8px',
                border: '2px solid #e5e7eb',
                padding: '10px 12px',
                fontSize: '15px',
                color: '#1f2937',
                background: '#f9fafb',
              }}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full"
            style={{
              background: '#f97316',
              color: '#ffffff',
              borderRadius: '980px',
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: 500,
              border: 'none',
              cursor: 'pointer',
              letterSpacing: '-0.01em',
              marginTop: '8px',
            }}
          >
            Registrar
          </button>
        </form>
      </div>
    </div>
  )
}
