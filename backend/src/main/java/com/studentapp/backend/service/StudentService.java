package com.studentapp.backend.service;

import com.studentapp.backend.model.Student;
import com.studentapp.backend.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student addStudent(Student student) {
        return studentRepository.save(student);
    }

    public Student updateStudent(int id, Student updated) {
        Optional<Student> existing = studentRepository.findById(id);
        if (existing.isPresent()) {
            Student s = existing.get();
            s.setName(updated.getName());
            s.setEmail(updated.getEmail());
            s.setCourse(updated.getCourse());
            return studentRepository.save(s);
        }
        return null;
    }

    public boolean deleteStudent(int id) {
        if (studentRepository.existsById(id)) {
            studentRepository.deleteById(id);
            return true;
        }
        return false;
    }
}