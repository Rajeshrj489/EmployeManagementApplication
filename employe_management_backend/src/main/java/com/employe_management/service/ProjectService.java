package com.employe_management.service;

import com.employe_management.entity.Project;
import com.employe_management.repository.ProjectRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;


    public ProjectService(
            ProjectRepository projectRepository
    ) {
        this.projectRepository = projectRepository;
    }


    // CREATE PROJECT

    public Project createProject(Project project) {

        return projectRepository.save(project);

    }


    // GET ALL PROJECTS

    public List<Project> getAllProjects() {

        return projectRepository.findAll();

    }


    // GET PROJECT BY ID

    public Project getProjectById(Long id) {

        return projectRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Project not found with id: " + id
                        )
                );

    }


    // UPDATE PROJECT

    public Project updateProject(
            Long id,
            Project projectData
    ) {

        Project existingProject =
                getProjectById(id);


        existingProject.setName(
                projectData.getName()
        );

        existingProject.setDescription(
                projectData.getDescription()
        );

        existingProject.setEmployees(
                projectData.getEmployees()
        );

        existingProject.setStartDate(
                projectData.getStartDate()
        );

        existingProject.setEndDate(
                projectData.getEndDate()
        );

        existingProject.setProgress(
                projectData.getProgress()
        );

        existingProject.setStatus(
                projectData.getStatus()
        );


        return projectRepository.save(
                existingProject
        );
    }


    // DELETE PROJECT

    public void deleteProject(Long id) {

        Project project =
                getProjectById(id);

        projectRepository.delete(project);

    }
}