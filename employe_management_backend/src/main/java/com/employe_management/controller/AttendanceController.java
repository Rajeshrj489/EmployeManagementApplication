package com.employe_management.controller;

import org.springframework.web.bind.annotation.*;

import com.employe_management.model.Attendance;
import com.employe_management.repository.AttendanceRepository;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "http://localhost:5173")
public class AttendanceController {

    private final AttendanceRepository attendanceRepository;

    public AttendanceController(
            AttendanceRepository attendanceRepository
    ) {
        this.attendanceRepository = attendanceRepository;
    }

    // SAVE ATTENDANCE

    @PostMapping
    public List<Attendance> saveAttendance(
            @RequestBody List<Attendance> attendanceList
    ) {

        for (Attendance attendance : attendanceList) {

            attendanceRepository
                    .findByEmployeeIdAndDate(
                            attendance.getEmployeeId(),
                            attendance.getDate()
                    )
                    .ifPresentOrElse(

                            existingAttendance -> {

                                existingAttendance.setStatus(
                                        attendance.getStatus()
                                );

                                attendanceRepository.save(
                                        existingAttendance
                                );
                            },

                            () -> attendanceRepository.save(
                                    attendance
                            )
                    );
        }

        return attendanceList;
    }
}
