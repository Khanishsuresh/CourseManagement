package com.springboot.backend.Repository;

import com.springboot.backend.Model.Course;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

@Repository
public interface CourseRepository extends JpaRepository<Course , Long>{
    
}
