package com.example.Ecommerce.model;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonProperty;

public class UtilisateurDTO {
    private Long id;
    private String nom_utilisateur;

    @JsonCreator
    public UtilisateurDTO(@JsonProperty("id") Long id,
                          @JsonProperty("nom_utilisateur") String nom_utilisateur) {
        this.id = id;
        this.nom_utilisateur = nom_utilisateur;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNom_utilisateur() {
        return nom_utilisateur;
    }

    public void setNom_utilisateur(String nom_utilisateur) {
        this.nom_utilisateur = nom_utilisateur;
    }
}
