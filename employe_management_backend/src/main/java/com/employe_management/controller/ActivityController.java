package com.employe_management.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.employe_management.entity.Activity;
import com.employe_management.service.ActivityService;

@RestController
@RequestMapping("/api/activities")
@CrossOrigin("http://localhost:5173")
public class ActivityController {

    private final ActivityService activityService;

    public ActivityController(
            ActivityService activityService
    ) {
        this.activityService = activityService;
    }

    // CREATE
    @PostMapping
    public ResponseEntity<Activity> createActivity(
            @RequestBody Activity activity
    ) {

        return ResponseEntity.ok(
                activityService.createActivity(activity)
        );
    }

    // GET ALL
    @GetMapping
    public ResponseEntity<List<Activity>>
            getAllActivities() {

        return ResponseEntity.ok(
                activityService.getAllActivities()
        );
    }

    // GET RECENT ACTIVITIES
    @GetMapping("/recent")
    public ResponseEntity<List<Activity>>
            getRecentActivities() {

        return ResponseEntity.ok(
                activityService.getRecentActivities()
        );
    }

    // GET BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Activity>
            getActivityById(
                    @PathVariable Long id
            ) {

        return ResponseEntity.ok(
                activityService.getActivityById(id)
        );
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Activity>
            updateActivity(
                    @PathVariable Long id,
                    @RequestBody Activity activity
            ) {

        return ResponseEntity.ok(
                activityService.updateActivity(
                        id,
                        activity
                )
        );
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<String>
            deleteActivity(
                    @PathVariable Long id
            ) {

        activityService.deleteActivity(id);

        return ResponseEntity.ok(
                "Activity deleted successfully"
        );
    }
}