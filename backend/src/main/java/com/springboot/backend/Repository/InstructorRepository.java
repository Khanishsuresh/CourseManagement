package com.springboot.backend.Repository;

import com.springboot.backend.Model.Instructor;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

@Repository
public interface InstructorRepository extends JpaRepository<Instructor , Long>{

}
