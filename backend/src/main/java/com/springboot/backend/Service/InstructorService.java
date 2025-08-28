package com.springboot.backend.Service;

import com.springboot.backend.Model.Instructor;
import com.springboot.backend.Repository.InstructorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class InstructorService {
	@Autowired
	private InstructorRepository instructorRepository;

	public List<Instructor> getAllInstructors() {
		return instructorRepository.findAll();
	}

	public Instructor createInstructor(Instructor instructor) {
		return instructorRepository.save(instructor);
	}

	public Instructor getInstructorById(Long id) {
		Optional<Instructor> instructor = instructorRepository.findById(id);
		return instructor.orElse(null);
	}

	public Instructor updateInstructor(Long id, Instructor updatedInstructor) {
		Optional<Instructor> optionalInstructor = instructorRepository.findById(id);
		if (optionalInstructor.isPresent()) {
			Instructor instructor = optionalInstructor.get();
			instructor.setFirstName(updatedInstructor.getFirstName());
			instructor.setLastName(updatedInstructor.getLastName());
			instructor.setEmail(updatedInstructor.getEmail());
			return instructorRepository.save(instructor);
		}
		return null;
	}

	public void deleteInstructor(Long id) {
		instructorRepository.deleteById(id);
	}
}
