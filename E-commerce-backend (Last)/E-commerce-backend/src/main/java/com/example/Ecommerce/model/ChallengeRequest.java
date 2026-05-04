package com.example.Ecommerce.model;

public class ChallengeRequest {
    private Long id_cat;
    private String userDescription;

    // Default constructor
    public ChallengeRequest() {
    }

    // Getters and setters
    public Long getId_cat() {
        return id_cat;
    }

    public void setId_cat(Long id_cat) {
        this.id_cat = id_cat;
    }

    public String getUserDescription() {
        return userDescription;
    }

    public void setUserDescription(String description) {
        this.userDescription = userDescription;
    }
}