
import './App.css'
import { useState } from 'react'
import HomePage from './ui/pages/HomePage'
import StudentRegisterDialog from './ui/components/student/StudentRegisterDialog'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handleRegister = async (_name, _studentKey) => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
  }

  return (
    <>
      {isAuthenticated ? (
        <HomePage onLogout={handleLogout} />
      ) : (
        <div className="flex items-center justify-center min-h-screen" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
          <StudentRegisterDialog
            isOpen={true}
            onClose={() => {}}
            onRegister={handleRegister}
          />
        </div>
      )}
    </>
  )
}

export default App
