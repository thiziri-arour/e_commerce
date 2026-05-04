package com.example.Ecommerce.auth;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class AccountInfo {

    private Long id;
    private String nom_utilisateur;
    private String email;
    private String numtel;
    private String role;
    private String nom;
    private String prenom;
    private String sexe;
    private String ville;
    private String adress;
    private LocalDate date_naissance;
    
    private LocalDateTime date_inscription;

    public AccountInfo() { }
    
    

    public AccountInfo(Long id, String nom_utilisateur, String email, String mdp, String numtel, String role,
			String nom, String prenom, LocalDate date_naissance, String sexe, String ville, String adress,
			LocalDateTime date_inscription) {
		super();
		this.id = id;
		this.nom_utilisateur = nom_utilisateur;
		this.email = email;
		this.numtel = numtel;
		this.role = role;
		this.nom = nom;
		this.prenom = prenom;
		this.sexe = sexe;
		this.ville = ville;
		this.adress = adress;
		this.date_inscription = date_inscription;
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



	public String getEmail() {
		return email;
	}



	public void setEmail(String email) {
		this.email = email;
	}



	public String getNumtel() {
		return numtel;
	}



	public void setNumtel(String numtel) {
		this.numtel = numtel;
	}



	public String getRole() {
		return role;
	}



	public void setRole(String role) {
		this.role = role;
	}



	public String getNom() {
		return nom;
	}



	public void setNom(String nom) {
		this.nom = nom;
	}



	public String getPrenom() {
		return prenom;
	}



	public void setPrenom(String prenom) {
		this.prenom = prenom;
	}




	public String getSexe() {
		return sexe;
	}



	public void setSexe(String sexe) {
		this.sexe = sexe;
	}



	public String getVille() {
		return ville;
	}



	public void setVille(String ville) {
		this.ville = ville;
	}



	public String getAdress() {
		return adress;
	}



	public void setAdress(String adress) {
		this.adress = adress;
	}



	public LocalDateTime getDate_inscription() {
		return date_inscription;
	}



	public void setDate_inscription(LocalDateTime date_inscription) {
		this.date_inscription = date_inscription;
	}



	public LocalDate getDate_naissance() {
		return date_naissance;
	}



	public void setDate_naissance(LocalDate date_naissance) {
		this.date_naissance = date_naissance;
	}


    
    

    
}
