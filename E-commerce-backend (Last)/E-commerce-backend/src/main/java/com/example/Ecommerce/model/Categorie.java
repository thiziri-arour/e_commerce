package com.example.Ecommerce.model;

import java.io.Serializable;
import java.util.List;
import java.util.ArrayList;


import jakarta.persistence.*;


@Entity
@Table(name = "categorie")
public class Categorie implements Serializable {
    
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_cat")
    private Long id_cat;
    
    @Column(name = "nom", unique = true, nullable = false)
    private String nom;
    
    @Column(name = "icon")
    private String icon;

    /*@OneToMany(mappedBy = "categorie", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<SousCategorie> sousCategories = new ArrayList<>();*/
    
    public Categorie() {}

    public Categorie(Long id_cat, String nom,String icon) {
        this.id_cat = id_cat;
        this.nom = nom;
        this.icon = icon;
    }
    /*public Categorie(Long id_cat, String nom,String icon,List<SousCategorie> sousCategories) {
        this.id_cat = id_cat;
        this.nom = nom;
        this.icon = icon;
        this.sousCategories = sousCategories;

    }

    public List<SousCategorie> getSousCategories() {
		return sousCategories;
	}

	public void setSousCategories(List<SousCategorie> sousCategories) {
		this.sousCategories = sousCategories;
	}*/

	public String getIcon() {
		return icon;
	}

	public void setIcon(String icon) {
		this.icon = icon;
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
    
    /*public List<SousCategorie> getSousCategories() {
        return sousCategories;
    }

    public void setSousCategories(List<SousCategorie> sousCategories) {
        this.sousCategories = sousCategories;
    }*/
    
}

