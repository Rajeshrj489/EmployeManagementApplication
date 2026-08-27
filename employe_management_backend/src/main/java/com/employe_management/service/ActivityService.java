package com.employe_management.service;

import java.util.List;

import com.employe_management.entity.Activity;

public interface ActivityService {

    Activity createActivity(Activity activity);

    List<Activity> getAllActivities();

    List<Activity> getRecentActivities();

    Activity getActivityById(Long id);

    Activity updateActivity(Long id, Activity activity);

    void deleteActivity(Long id);
}