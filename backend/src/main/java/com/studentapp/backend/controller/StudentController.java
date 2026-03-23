package com.studentapp.backend.controller;

import com.studentapp.backend.model.Student;
import com.studentapp.backend.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "http://localhost:3000")  // Allow React to connect
public class StudentController {

    @Autowired
    private StudentService studentService;

    // GET all students
    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentService.getAllStudents());
    }

    // POST add student
    @PostMapping
    public ResponseEntity<Student> addStudent(@RequestBody Student student) {
        return ResponseEntity.status(HttpStatus.CREATED)
               .body(studentService.addStudent(student));
    }

    // PUT update student
    @PutMapping("/{id}")
    public ResponseEntity<?> updateStudent(@PathVariable int id,
                                           @RequestBody Student student) {
        Student updated = studentService.updateStudent(id, student);
        if (updated != null) return ResponseEntity.ok(updated);
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
               .body("Student not found with ID: " + id);
    }

    // DELETE student
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteStudent(@PathVariable int id) {
        boolean deleted = studentService.deleteStudent(id);
        if (deleted) return ResponseEntity.ok("Student deleted successfully!");
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
               .body("Student not found with ID: " + id);
    }
}