import React, { useState } from 'react';
import axios from 'axios';

function AddStudent({ onStudentAdded, editStudent, onStudentUpdated }) {

  const [form, setForm] = useState(
    editStudent || { name: '', email: '', course: '' }
  );

  React.useEffect(() => {
    if (editStudent) setForm(editStudent);
    else setForm({ name: '', email: '', course: '' });
  }, [editStudent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.course) {
      alert('Please fill all fields!');
      return;
    }

    if (editStudent) {
      // UPDATE
      axios.put(`http://localhost:8080/students/${editStudent.id}`, form)
        .then(() => {
          onStudentUpdated();
          setForm({ name: '', email: '', course: '' });
        })
        .catch(err => console.error(err));
    } else {
      // ADD
      axios.post('http://localhost:8080/students', form)
        .then(() => {
          onStudentAdded();
          setForm({ name: '', email: '', course: '' });
        })
        .catch(err => console.error(err));
    }
  };

  return (
    <div>
      <h2>{editStudent ? 'Update Student' : 'Add New Student'}</h2>
      <div className="form-section">
        <input
          type="text" name="name"
          placeholder="Name" value={form.name}
          onChange={handleChange}
        />
        <input
          type="email" name="email"
          placeholder="Email" value={form.email}
          onChange={handleChange}
        />
        <input
          type="text" name="course"
          placeholder="Course" value={form.course}
          onChange={handleChange}
        />
        <button
          className={editStudent ? 'update-btn' : 'add-btn'}
          onClick={handleSubmit}
        >
          {editStudent ? 'Update Student' : 'Add Student'}
        </button>
      </div>
    </div>
  );
}

export default AddStudent;