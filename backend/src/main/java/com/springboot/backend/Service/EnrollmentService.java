
package com.springboot.backend.Service;

import com.springboot.backend.Model.*;
import com.springboot.backend.Repository.EnrollmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;
import java.time.*;

@Service
public class EnrollmentService {
	@Autowired
	private EnrollmentRepository enrollmentRepository;

	public Enrollment enrollStudent(Student student, Course course) {
		Enrollment enrollment = new Enrollment(student, course);
		return enrollmentRepository.save(enrollment);
	}

	public List<Enrollment> getAllEnrollments() {
		return enrollmentRepository.findAll();
	}

	public Optional<Enrollment> getEnrollmentById(Long id) {
		return enrollmentRepository.findById(id);
	}

	public Enrollment updateEnrollment(Long id, Enrollment updatedEnrollment) {
		Optional<Enrollment> optionalEnrollment = enrollmentRepository.findById(id);
		if (optionalEnrollment.isPresent()) {
			Enrollment enrollment = optionalEnrollment.get();
			enrollment.setStudent(updatedEnrollment.getStudent());
			enrollment.setCourse(updatedEnrollment.getCourse());
			enrollment.setEnrollmentTime(LocalDateTime.now());
			return enrollmentRepository.save(enrollment);
		}
		return null;
	}

	public boolean deleteEnrollment(Long id) {
		if (enrollmentRepository.existsById(id)) {
			enrollmentRepository.deleteById(id);
			return true;
		}
		return false;
	}
}
