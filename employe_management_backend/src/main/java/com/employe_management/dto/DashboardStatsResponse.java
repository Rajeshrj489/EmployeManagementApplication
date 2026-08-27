package com.employe_management.dto;

public class DashboardStatsResponse {

    private long totalEmployees;
    private long activeEmployees;
    private long onLeave;
    private long departments;

    public DashboardStatsResponse(
            long totalEmployees,
            long activeEmployees,
            long onLeave,
            long departments
    ) {
        this.totalEmployees = totalEmployees;
        this.activeEmployees = activeEmployees;
        this.onLeave = onLeave;
        this.departments = departments;
    }

    public long getTotalEmployees() {
        return totalEmployees;
    }

    public long getActiveEmployees() {
        return activeEmployees;
    }

    public long getOnLeave() {
        return onLeave;
    }

    public long getDepartments() {
        return departments;
    }
}