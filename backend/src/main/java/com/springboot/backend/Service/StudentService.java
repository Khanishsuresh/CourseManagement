package com.springboot.backend.Service;

import com.springboot.backend.Model.Student;
import com.springboot.backend.Repository.StudentRepository;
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

	public Student createStudent(Student student) {
		return studentRepository.save(student);
	}

	public Student getStudentById(Long id) {
		Optional<Student> student = studentRepository.findById(id);
		return student.orElse(null);
	}

	public Student updateStudent(Long id, Student updatedStudent) {
		Optional<Student> optionalStudent = studentRepository.findById(id);
		if (optionalStudent.isPresent()) {
			Student student = optionalStudent.get();
			student.setFirstName(updatedStudent.getFirstName());
			student.setLastName(updatedStudent.getLastName());
			student.setEmail(updatedStudent.getEmail());
			return studentRepository.save(student);
		}
		return null;
	}

	public void deleteStudent(Long id) {
		studentRepository.deleteById(id);
	}
}
