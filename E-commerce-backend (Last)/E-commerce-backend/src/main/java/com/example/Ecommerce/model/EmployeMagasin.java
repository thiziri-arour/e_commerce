package com.example.Ecommerce.model;

import java.io.Serializable;
import java.util.List;
import java.util.ArrayList;


import jakarta.persistence.*;

@Entity
@Table(name = "employemagasin")
public class EmployeMagasin implements Serializable {
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @ManyToOne
    @JoinColumn(name = "id_mag", referencedColumnName = "id_mag", nullable = false, 
            foreignKey = @ForeignKey(name = "id_mag", 
            foreignKeyDefinition = "FOREIGN KEY (id_mag) REFERENCES magasin (id_mag) ON DELETE CASCADE ON UPDATE CASCADE"))
    private Magasin magasin;

    @ManyToOne
    @JoinColumn(name = "id_utilisateur", referencedColumnName = "id", nullable = false, 
            foreignKey = @ForeignKey(name = "id_utilisateur", 
            foreignKeyDefinition = "FOREIGN KEY (id_utilisateur) REFERENCES utilisateur (id) ON DELETE CASCADE ON UPDATE CASCADE"))
    private Utilisateur utilisateur;

    public EmployeMagasin() {}

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Magasin getMagasin() {
        return magasin;
    }

    public void setMagasin(Magasin magasin) {
        this.magasin = magasin;
    }

    public Utilisateur getUtilisateur() {
        return utilisateur;
    }

    public void setUtilisateur(Utilisateur utilisateur) {
        this.utilisateur = utilisateur;
    }
}

