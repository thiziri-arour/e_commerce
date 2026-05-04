package com.example.Ecommerce.auth;

import com.example.Ecommerce.model.Utilisateur;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class AuthResponse {

    private String accessToken;
    private boolean error;
    private String message;

    @JsonProperty("user")
    private AccountInfo user;

    public AuthResponse() {
        this.user = new AccountInfo();
    }

    public AuthResponse(String accessToken, boolean error) {
        this.accessToken = accessToken;
        this.error = error;
    }

    public String getAccessToken() {
        return accessToken;
    }

    public void setAccessToken(String accessToken) {
        this.accessToken = accessToken;
    }

    public boolean isError() {
        return error;
    }

    public void setError(boolean error) {
        this.error = error;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public AccountInfo getUser() {
        return user;
    }

    // Setting user information based on jwt subject
    // Needed for the authState hook on the frontend
    public void setUser(String[] subject) {
        user.setId(Long.parseLong(subject[0]));
        user.setNom_utilisateur(subject[1]);
        user.setEmail(subject[2]);
        user.setNumtel(subject[3]);
        user.setRole(subject[4]);
        user.setNom(subject[5]);
        user.setPrenom(subject[5]);
        if (subject.length > 7) {
            user.setSexe(subject[7]);
        }

        if (subject.length > 8) {
            user.setVille(subject[8]);
        }

        if (subject.length > 9) {
            user.setAdress(subject[9]);
        }
    }
      
//    LocalDate dateNaissance = LocalDate.parse(subject[7], DateTimeFormatter.ofPattern("dd/MM/yyyy"));
//    user.setDate_naissance(dateNaissance);

    // Setting user information to use for editing account settings
    public void setUser(Utilisateur utilisateur) {
        user.setId(utilisateur.getId());
        user.setEmail(utilisateur.getEmail());
        user.setNom_utilisateur(utilisateur.getNom_utilisateur());
        user.setNumtel(utilisateur.getNumtel());
        user.setRole(utilisateur.getRole());
        user.setNom(utilisateur.getNom());
        user.setPrenom(utilisateur.getPrenom());
        user.setSexe(utilisateur.getSexe());
        user.setVille(utilisateur.getVille());
        user.setAdress(utilisateur.getAdress());
    }
}
