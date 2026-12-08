import { Link } from 'react-router-dom'
import { students } from '../data/studentsData'

const StudentList = () => {
  return (
    <section className="page">
      <h1>Students Directory</h1>
      <p>Select any student to view their dynamic profile details via <code>/students/:id</code>.</p>
      
      <div className="students-grid">
        {students.map((student) => (
          <article className="student-card" key={student.id}>
            <div className="student-avatar">{student.name.charAt(0)}</div>
            <h2>{student.name}</h2>
            <p className="student-meta">Roll No: <strong>{student.rollNo}</strong></p>
            <p className="student-course">{student.course}</p>
            <div className="student-card-footer">
              <span className="gpa-badge">GPA: {student.gpa}</span>
              <Link to={`/students/${student.id}`} className="view-btn">
                View Profile &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default StudentList
