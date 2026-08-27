package com.employe_management.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.employe_management.model.Attendance;

import java.time.LocalDate;
import java.util.Optional;

public interface AttendanceRepository
        extends JpaRepository<Attendance, Long> {

    Optional<Attendance> findByEmployeeIdAndDate(
            Long employeeId,
            LocalDate date
    );
}
