package com.ragarecorder.backend.dto;

public class LoginResponse {

    private String message;
    private Long id;
    private String name;
    private String email;

    public LoginResponse() {
    }

    public LoginResponse(String message, Long id, String name, String email) {
        this.message = message;
        this.id = id;
        this.name = name;
        this.email = email;
    }

    public String getMessage() {
        return message;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }
}