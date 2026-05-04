package com.example.Ecommerce.model;

import java.io.Serializable;
import jakarta.persistence.*;

@Entity
@Table(name = "challenges")
public class challenges implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_game")
    private Long id_cat;

    @Column(name = "nom", nullable = false)
    private String nom;

    @Column(name = "description", nullable = false)
    private String description;

    public challenges() {}

    public challenges(Long id_cat, String nom, String description) {
        this.id_cat = id_cat;
        this.nom = nom;
        this.description = description;
    }

    public Long getId_cat() {
        return id_cat;
    }

    public void setId_cat(Long id_cat) {
        this.id_cat = id_cat;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
