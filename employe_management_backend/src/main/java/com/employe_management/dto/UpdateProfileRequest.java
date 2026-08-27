package com.employe_management.dto;

public class UpdateProfileRequest {

    private String name;

    private String role;


    public UpdateProfileRequest() {
    }


    public String getName() {
        return name;
    }


    public void setName(String name) {
        this.name = name;
    }


    public String getRole() {
        return role;
    }


    public void setRole(String role) {
        this.role = role;
    }
}