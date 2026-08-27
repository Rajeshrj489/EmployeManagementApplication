package com.employe_management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.employe_management.entity.Activity;
import com.employe_management.entity.Employe;
import com.employe_management.repository.EmployeRepository;

@Service
public class EmployeServiceImpl implements EmployeService {

    private final EmployeRepository employeRepository;
    private final ActivityService activityService;


    public EmployeServiceImpl(
            EmployeRepository employeRepository,
            ActivityService activityService
    ) {
        this.employeRepository = employeRepository;
        this.activityService = activityService;
    }


    // =========================
    // CREATE EMPLOYEE
    // =========================

    @Override
    public Employe createEmploye(Employe employe) {

        Employe savedEmploye =
                employeRepository.save(employe);


        // SAVE ACTIVITY IN DATABASE

        Activity activity = new Activity();

        activity.setTitle(
                "Employee Added"
        );

        activity.setDescription(
                savedEmploye.getFirstName()
                        + " "
                        + savedEmploye.getLastName()
                        + " was added to the organization"
        );

        activity.setActivityType(
                "CREATE"
        );

        activityService.createActivity(activity);


        return savedEmploye;
    }


    // =========================
    // GET ALL EMPLOYEES
    // =========================

    @Override
    public List<Employe> getAllEmployes() {

        return employeRepository.findAll();
    }


    // =========================
    // GET RECENT EMPLOYEES
    // =========================

    @Override
    public List<Employe> getRecentEmployes() {

        return employeRepository
                .findTop3ByOrderByIdDesc();
    }


    // =========================
    // GET EMPLOYEE BY ID
    // =========================

    @Override
    public Employe getEmployeById(Long id) {

        return employeRepository
                .findById(id)
                .orElseThrow(
                        () -> new RuntimeException(
                                "Employe not found"
                        )
                );
    }


    // =========================
    // UPDATE EMPLOYEE
    // =========================

    @Override
    public Employe updateEmploye(
            Long id,
            Employe employe
    ) {

        Employe existingEmploye =
                getEmployeById(id);


        existingEmploye.setFirstName(
                employe.getFirstName()
        );

        existingEmploye.setLastName(
                employe.getLastName()
        );

        existingEmploye.setEmail(
                employe.getEmail()
        );

        existingEmploye.setDepartment(
                employe.getDepartment()
        );

        existingEmploye.setPosition(
                employe.getPosition()
        );

        existingEmploye.setStatus(
                employe.getStatus()
        );

        existingEmploye.setJoinDate(
                employe.getJoinDate()
        );


        Employe updatedEmploye =
                employeRepository.save(
                        existingEmploye
                );


        // SAVE UPDATE ACTIVITY

        Activity activity = new Activity();

        activity.setTitle(
                "Employee Updated"
        );

        activity.setDescription(
                updatedEmploye.getFirstName()
                        + " "
                        + updatedEmploye.getLastName()
                        + " information was updated"
        );

        activity.setActivityType(
                "UPDATE"
        );

        activityService.createActivity(activity);


        return updatedEmploye;
    }


    // =========================
    // DELETE EMPLOYEE
    // =========================

    @Override
    public void deleteEmploye(Long id) {

        Employe employe =
                getEmployeById(id);


        // SAVE EMPLOYEE NAME BEFORE DELETING

        String employeeName =
                employe.getFirstName()
                        + " "
                        + employe.getLastName();


        employeRepository.delete(employe);


        // SAVE DELETE ACTIVITY

        Activity activity = new Activity();

        activity.setTitle(
                "Employee Deleted"
        );

        activity.setDescription(
                employeeName
                        + " was removed from the organization"
        );

        activity.setActivityType(
                "DELETE"
        );

        activityService.createActivity(activity);
    }
}