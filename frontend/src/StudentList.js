import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AddStudent from './AddStudent';
import './styles.css';

function StudentList() {
  const [students, setStudents]       = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  // Fetch all students
  const fetchStudents = () => {
    axios.get('http://localhost:8080/students')
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => { fetchStudents(); }, []);

  // Delete student
  const deleteStudent = (id) => {
    axios.delete(`http://localhost:8080/students/${id}`)
      .then(() => fetchStudents())
      .catch(err => console.error(err));
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <AddStudent
        onStudentAdded={fetchStudents}
        editStudent={editStudent}
        onStudentUpdated={() => { fetchStudents(); setEditStudent(null); }}
      />

      {students.length === 0 ? (
        <p className="empty-msg">No students available</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Email</th>
              <th>Course</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.course}</td>
                <td>
                  <button className="edit-btn"
                    onClick={() => setEditStudent(s)}>
                    Edit
                  </button>
                  <button className="delete-btn"
                    onClick={() => deleteStudent(s.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;