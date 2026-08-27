package com.employe_management.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.employe_management.entity.Activity;

public interface ActivityRepository
        extends JpaRepository<Activity, Long> {

    List<Activity> findTop10ByOrderByCreatedAtDesc();
}