package com.springboot.backend.Repository;

import com.springboot.backend.Model.Enrollment;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment , Long>{
    
}
