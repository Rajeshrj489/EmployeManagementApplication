package com.employe_management.service;

import com.employe_management.dto.DashboardStatsResponse;
import com.employe_management.repository.EmployeRepository;

import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final EmployeRepository employeRepository;

    public DashboardService(
            EmployeRepository employeRepository) {

        this.employeRepository = employeRepository;
    }

    public DashboardStatsResponse getDashboardStats() {

        // Total employees
        long totalEmployees =
                employeRepository.count();

        // Employees with ACTIVE status
        long activeEmployees =
                employeRepository
                        .countByStatusIgnoreCase("Active");

        // Employees with ON LEAVE status
        long onLeave =
                employeRepository
                        .countByStatusIgnoreCase("On Leave");

        // Unique departments
        long departments =
                employeRepository
                        .findDistinctDepartments()
                        .size();

        return new DashboardStatsResponse(
                totalEmployees,
                activeEmployees,
                onLeave,
                departments
        );
    }
}