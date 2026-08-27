package com.employe_management.service;

import java.util.List;

import com.employe_management.entity.Employe;

public interface EmployeService {

    Employe createEmploye(Employe employe);

    List<Employe> getAllEmployes();

    // GET RECENTLY ADDED EMPLOYEES
    List<Employe> getRecentEmployes();

    Employe getEmployeById(Long id);

    Employe updateEmploye(Long id, Employe employe);

    void deleteEmploye(Long id);
}