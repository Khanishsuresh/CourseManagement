package com.springboot.backend.Controller;

import com.springboot.backend.Model.Instructor;
import com.springboot.backend.Service.InstructorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/instructors")
@CrossOrigin("http://localhost:3000")
public class InstructorController {
	@Autowired
	private InstructorService instructorService;

	@GetMapping
	public List<Instructor> getAllInstructors() {
		return instructorService.getAllInstructors();
	}

	@PostMapping
	public Instructor createInstructor(@RequestBody Instructor instructor) {
		return instructorService.createInstructor(instructor);
	}

	@GetMapping("/{id}")
	public Instructor getInstructorById(@PathVariable Long id) {
		return instructorService.getInstructorById(id);
	}

	@PutMapping("/{id}")
	public Instructor updateInstructor(@PathVariable Long id, @RequestBody Instructor instructor) {
		return instructorService.updateInstructor(id, instructor);
	}

	@DeleteMapping("/{id}")
	public void deleteInstructor(@PathVariable Long id) {
		instructorService.deleteInstructor(id);
	}
}
