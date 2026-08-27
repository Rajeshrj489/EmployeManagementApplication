package com.employe_management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.employe_management.entity.Activity;
import com.employe_management.repository.ActivityRepository;

@Service
public class ActivityServiceImpl
        implements ActivityService {

    private final ActivityRepository activityRepository;

    public ActivityServiceImpl(
            ActivityRepository activityRepository
    ) {
        this.activityRepository = activityRepository;
    }

    @Override
    public Activity createActivity(Activity activity) {

        return activityRepository.save(activity);
    }

    @Override
    public List<Activity> getAllActivities() {

        return activityRepository.findAll();
    }

    @Override
    public List<Activity> getRecentActivities() {

        return activityRepository
                .findTop10ByOrderByCreatedAtDesc();
    }

    @Override
    public Activity getActivityById(Long id) {

        return activityRepository
                .findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Activity not found"
                        )
                );
    }

    @Override
    public Activity updateActivity(
            Long id,
            Activity activity
    ) {

        Activity existingActivity =
                getActivityById(id);

        existingActivity.setTitle(
                activity.getTitle()
        );

        existingActivity.setDescription(
                activity.getDescription()
        );

        existingActivity.setActivityType(
                activity.getActivityType()
        );

        return activityRepository.save(
                existingActivity
        );
    }

    @Override
    public void deleteActivity(Long id) {

        Activity activity =
                getActivityById(id);

        activityRepository.delete(activity);
    }
}