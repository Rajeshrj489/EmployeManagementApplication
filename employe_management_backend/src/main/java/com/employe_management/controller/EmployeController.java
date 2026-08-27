package com.employe_management.controller;

import com.employe_management.entity.Employe;
import com.employe_management.service.EmployeService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employes")
@CrossOrigin("http://localhost:5173")
public class EmployeController {

    private final EmployeService employeService;

    public EmployeController(EmployeService employeService) {
        this.employeService = employeService;
    }

    // Create Employe
    @PostMapping
    public Employe createEmploye(@RequestBody Employe employe) {
        return employeService.createEmploye(employe);
    }

    // Get All Employes
    @GetMapping
    public List<Employe> getAllEmployes() {
        return employeService.getAllEmployes();
    }

    // Get Employe By ID
    @GetMapping("/{id}")
    public ResponseEntity<Employe> getEmployeById(@PathVariable Long id) {
        return ResponseEntity.ok(employeService.getEmployeById(id));
    }
    @GetMapping("/recent")
    public ResponseEntity<List<Employe>> getRecentEmployes() {

        return ResponseEntity.ok(
                employeService.getRecentEmployes()
        );
    }

    // Update Employe
    @PutMapping("/{id}")
    public ResponseEntity<Employe> updateEmploye(
            @PathVariable Long id,
            @RequestBody Employe employe) {

        return ResponseEntity.ok(
                employeService.updateEmploye(id, employe)
        );
    }

    // Delete Employe
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteEmploye(@PathVariable Long id) {

        employeService.deleteEmploye(id);

        return ResponseEntity.ok("Employe deleted successfully");
    }
}