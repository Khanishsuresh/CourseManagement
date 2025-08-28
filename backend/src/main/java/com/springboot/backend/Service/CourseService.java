package com.springboot.backend.Service;

import java.util.*;
import com.springboot.backend.Model.Course;
import com.springboot.backend.Repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CourseService {
	@Autowired
	private CourseRepository courseRepository;

	public List<Course> getAllCourses() {
		return courseRepository.findAll();
	}

	public Course createCourse(Course course) {
		return courseRepository.save(course);
	}

	public Course getCourseById(Long id) {
		Optional<Course> course = courseRepository.findById(id);
		return course.orElse(null);
	}

	public Course updateCourse(Long id, Course updatedCourse) {
		Optional<Course> optionalCourse = courseRepository.findById(id);
		if (optionalCourse.isPresent()) {
			Course course = optionalCourse.get();
			course.setTitle(updatedCourse.getTitle());
			course.setDescription(updatedCourse.getDescription());
			course.setInstructor(updatedCourse.getInstructor());
			return courseRepository.save(course);
		}
		return null;
	}

	public void deleteCourse(Long id) {
		courseRepository.deleteById(id);
	}
}
