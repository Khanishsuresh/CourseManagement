package com.springboot.backend.Repository;

import com.springboot.backend.Model.Student;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentRepository extends JpaRepository<Student , Long>{

}
