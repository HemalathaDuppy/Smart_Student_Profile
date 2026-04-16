import { useState } from 'react'
import StudentProfile from './components/StudentProfile'
import EditStudentForm from './components/EditStudentForm'
import { defaultStudent } from './data/studentData'
import './App.css'

function App() {
  const [student, setStudent] = useState(defaultStudent)
  const [isEditing, setIsEditing] = useState(false)

  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleSave = (updatedStudent) => {
    setStudent(updatedStudent)
    setIsEditing(false)
    alert('Student profile updated successfully!')
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📚 Smart Student Profile</h1>
        <p>Manage your academic information</p>
      </header>

      <main className="app-main">
        {isEditing ? (
          <EditStudentForm
            student={student}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        ) : (
          <StudentProfile
            student={student}
            onEdit={handleEdit}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Smart Student Profile System. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
