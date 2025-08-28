package com.springboot.backend.Controller;

import com.springboot.backend.Model.Enrollment;
import com.springboot.backend.Service.EnrollmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/enrollments")
@CrossOrigin("http://localhost:3000")
public class EnrollmentController {
	@Autowired
	private EnrollmentService enrollmentService;

	@GetMapping
	public List<Enrollment> getAllEnrollments() {
		return enrollmentService.getAllEnrollments();
	}

	@GetMapping("/{id}")
	public Optional<Enrollment> getEnrollmentById(@PathVariable Long id) {
		return enrollmentService.getEnrollmentById(id);
	}

	@PostMapping
	public Enrollment enrollStudent(@RequestBody Enrollment enrollment) {
		Long studentId = enrollment.getStudent().getId();
		Long courseId = enrollment.getCourse().getId();
		return enrollmentService.enrollStudent(studentId, courseId);
	}

	@PutMapping("/{id}")
	public Enrollment updateEnrollment(@PathVariable Long id, @RequestBody Enrollment enrollment) {
		return enrollmentService.updateEnrollment(id, enrollment);
	}

	@DeleteMapping("/{id}")
	public void deleteEnrollment(@PathVariable Long id) {
		enrollmentService.deleteEnrollment(id);
	}
}