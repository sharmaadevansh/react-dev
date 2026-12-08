import { Link, useNavigate, useParams } from 'react-router-dom'
import { students } from '../data/studentsData'

const Student = () => {
  // useParams extracts dynamic route parameters (e.g. :id from /students/:id)
  const { id } = useParams()
  const navigate = useNavigate()

  const student = students.find((s) => s.id === id)

  if (!student) {
    return (
      <section className="page student-detail-page">
        <div className="not-found-card">
          <h1>Student Not Found</h1>
          <p>No student record matches ID: <code>{id}</code></p>
          <div className="action-buttons">
            <button className="back-btn" onClick={() => navigate('/students')}>
              &larr; Back to Directory
            </button>
            <Link to="/students/1" className="pill-link">
              Try Student 1
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="page student-detail-page">
      <div className="student-header-bar">
        <button className="back-btn" onClick={() => navigate('/students')}>
          &larr; Back to All Students
        </button>
        <span className="route-badge">Dynamic URL: <code>/students/{id}</code></span>
      </div>

      <div className="student-profile-card">
        <div className="profile-header">
          <div className="profile-avatar">{student.name.charAt(0)}</div>
          <div>
            <h1>{student.name}</h1>
            <p className="student-subtitle">{student.course}</p>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-box">
            <span className="stat-label">Roll Number</span>
            <span className="stat-value">{student.rollNo}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Semester</span>
            <span className="stat-value">{student.semester}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Cumulative GPA</span>
            <span className="stat-value">{student.gpa}</span>
          </div>
        </div>

        <div className="profile-info-section">
          <h3>Contact</h3>
          <p><strong>Email:</strong> {student.email}</p>
        </div>

        <div className="profile-info-section">
          <h3>About</h3>
          <p>{student.bio}</p>
        </div>

        <div className="profile-info-section">
          <h3>Skills & Competencies</h3>
          <div className="skills-chips">
            {student.skills.map((skill) => (
              <span className="skill-chip" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Quick switcher to test other dynamic routes */}
      <div className="dynamic-switcher">
        <h3>Switch to another Student Route:</h3>
        <div className="switcher-links">
          {students.map((s) => (
            <Link
              key={s.id}
              to={`/students/${s.id}`}
              className={`switcher-pill ${s.id === id ? 'active-pill' : ''}`}
            >
              {s.name} ({s.id})
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Student
