package com.employe_management.repository;

import java.util.List;

import com.employe_management.entity.Employe;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface EmployeRepository extends JpaRepository<Employe, Long> {

    long countByStatusIgnoreCase(String status);

    @Query("""
            SELECT DISTINCT e.department
            FROM Employe e
            WHERE e.department IS NOT NULL
            AND e.department <> ''
            """)
    List<String> findDistinctDepartments();

    List<Employe> findTop3ByOrderByIdDesc();
}