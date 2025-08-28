package com.springboot.backend.Service;

import com.springboot.backend.Model.*;
import com.springboot.backend.Repository.EnrollmentRepository;
import com.springboot.backend.Repository.StudentRepository;
import com.springboot.backend.Repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;
import java.time.*;

@Service
public class EnrollmentService {
	@Autowired
	private EnrollmentRepository enrollmentRepository;

	@Autowired
	private StudentRepository studentRepository;

	@Autowired
	private CourseRepository courseRepository;

	public Enrollment enrollStudent(Long studentId, Long courseId) {
		Student student = studentRepository.findById(studentId)
				.orElseThrow(() -> new RuntimeException("Student not found with id: " + studentId));
		Course course = courseRepository.findById(courseId)
				.orElseThrow(() -> new RuntimeException("Course not found with id: " + courseId));

		Enrollment enrollment = new Enrollment(student, course);
		return enrollmentRepository.save(enrollment);
	}

	public List<Enrollment> getAllEnrollments() {
		return enrollmentRepository.findAll();
	}

	public Optional<Enrollment> getEnrollmentById(Long id) {
		return enrollmentRepository.findById(id);
	}

	// === THIS IS THE CORRECTED UPDATE METHOD ===
	public Enrollment updateEnrollment(Long id, Enrollment updatedEnrollment) {
		// Fetch the existing enrollment record
		Enrollment enrollment = enrollmentRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Enrollment not found with id: " + id));

		// Fetch the managed student entity
		Student student = studentRepository.findById(updatedEnrollment.getStudent().getId())
				.orElseThrow(() -> new RuntimeException("Student not found with id: " + updatedEnrollment.getStudent().getId()));
		
		// Fetch the managed course entity
		Course course = courseRepository.findById(updatedEnrollment.getCourse().getId())
				.orElseThrow(() -> new RuntimeException("Course not found with id: " + updatedEnrollment.getCourse().getId()));

		// Update the found enrollment with the managed entities
		enrollment.setStudent(student);
		enrollment.setCourse(course);
		
		// Optionally update the timestamp
		enrollment.setEnrollmentTime(LocalDateTime.now());
		
		return enrollmentRepository.save(enrollment);
	}
	// ===========================================

	public boolean deleteEnrollment(Long id) {
		if (enrollmentRepository.existsById(id)) {
			enrollmentRepository.deleteById(id);
			return true;
		}
		return false;
	}
}