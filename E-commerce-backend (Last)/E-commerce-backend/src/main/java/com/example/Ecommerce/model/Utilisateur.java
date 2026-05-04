package com.example.Ecommerce.model;

import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import jakarta.persistence.*;
import java.io.Serializable;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "utilisateur")
public class Utilisateur implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nom_utilisateur", unique = true, nullable = false, length = 30)
    private String nom_utilisateur;

    @Column(name = "email", unique = true, nullable = false)
    private String email;

    @Column(name = "mdp", nullable = false)
    private String mdp;

    @Column(name = "role", length = 80)
    private String role;

    @Column(name = "nom", length = 80, nullable = false)
    private String nom;
    
    @Column(name = "prenom", length = 80, nullable = false)
    private String prenom;

    @Column(name = "numtel", length = 80, nullable = false)
    private String numtel;

    @Column(name = "adress", length = 250, nullable = false)
    private String adress;
    
    @Column(name = "sexe")
    private String sexe;
    
    @Column(name = "ville")
    private String ville;

    @Column(name = "date_naissance")
    private LocalDate date_naissance;

    @Column(name = "date_inscription")
    private LocalDateTime date_inscription;


    @Column(name = "etat")
    private String etat = "active";
    
    @Column(name = "nb_signal")
    private int nb_signal = 0;
    
    @Column(name = "credit")
    private int credit = 0;
    
    @Column(name = "enabled")
    private boolean enabled = false;



    @OneToOne(cascade = CascadeType.REMOVE, fetch = FetchType.LAZY, orphanRemoval = true, mappedBy = "utilisateur")
    private EmailVerificationToken emailToken;

    @OneToOne(cascade = CascadeType.REMOVE, fetch = FetchType.LAZY, orphanRemoval = true, mappedBy = "utilisateur")
    private ForgotPasswordToken passwordToken;
    
    

    
    

    // Default constructor
    public Utilisateur() {}
    

    public Utilisateur(Long id, String nom_utilisateur, String email, String mdp, String role, String nom, String prenom,
			String numtel, String adress, String sexe, String ville, LocalDate date_naissance,
			LocalDateTime date_inscription, String etat, int nb_signal, int credit, boolean enabled) {
		super();
		this.id = id;
		this.nom_utilisateur = nom_utilisateur;
		this.email = email;
		this.mdp = mdp;
		this.role = role;
		this.nom = nom;
		this.prenom = prenom;
		this.numtel = numtel;
		this.adress = adress;
		this.sexe = sexe;
		this.ville = ville;
		this.date_naissance = date_naissance;
		this.date_inscription = date_inscription;
		this.etat = etat;
		this.nb_signal = nb_signal;
		this.credit = credit;
		this.enabled = enabled;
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


	public String getMdp() {
		return mdp;
	}


	public void setMdp(String mdp) {
		this.mdp = mdp;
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


	public String getNumtel() {
		return numtel;
	}


	public void setNumtel(String numtel) {
		this.numtel = numtel;
	}


	public String getAdress() {
		return adress;
	}


	public void setAdress(String adress) {
		this.adress = adress;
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


	public LocalDate getDate_naissance() {
		return date_naissance;
	}


	public void setDate_naissance(LocalDate date_naissance) {
		this.date_naissance = date_naissance;
	}


	public LocalDateTime getDate_inscription() {
		return date_inscription;
	}


	public void setDate_inscription(LocalDateTime date_inscription) {
		this.date_inscription = date_inscription;
	}


	public String getEtat() {
		return etat;
	}


	public void setEtat(String etat) {
		this.etat = etat;
	}


	public int getNb_signal() {
		return nb_signal;
	}


	public void setNb_signal(int nb_signal) {
		this.nb_signal = nb_signal;
	}


	public int getCredit() {
		return credit;
	}


	public void setCredit(int credit) {
		this.credit = credit;
	}


	public boolean isEnabled() {
		return enabled;
	}


	public void setEnabled(boolean enabled) {
		this.enabled = enabled;
	}


    public String toString() {
        return "id: " + getId() + "\n" +
                "nom_utilisateur: " + getNom_utilisateur() + "\n" +
                "email: " + getEmail() + "\n" +
                "mdp: " + getMdp() + "\n" +
                "role: " + getRole() + "\n"+
                "nom: " + getNom() + "\n" +
                "prenom: " + getPrenom() + "\n" +
                "numtel: " + getNumtel() + "\n" +
                "adress: " + getAdress() + "\n" + 
                "sexe: " + getSexe() + "\n" +
                "ville: " + getVille() + "\n" +
                "date_naissance: " + getDate_naissance() + "\n";
    }
}
