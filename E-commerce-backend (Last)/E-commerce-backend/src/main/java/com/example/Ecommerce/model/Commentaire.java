package com.example.Ecommerce.model;

import java.io.Serializable;
import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.ForeignKey;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
@Entity
@Table(name = "comment")
public class Commentaire {
	
	
		
	    @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id_cmnt;

	    
	    @ManyToOne
	    @JoinColumn(name = "produit",referencedColumnName = "id_prod", nullable = false, 
                foreignKey = @ForeignKey(name = "fkproduitcomm", 
                foreignKeyDefinition = "FOREIGN KEY (produit) REFERENCES Produit (id_prod) ON DELETE CASCADE ON UPDATE CASCADE"))
	    private Produit produit;

	    @ManyToOne
	    @JoinColumn(name = "emetteur", referencedColumnName = "id", nullable = false, 
	                foreignKey = @ForeignKey(name = "fkCommUser", 
	                                         foreignKeyDefinition = "FOREIGN KEY (emetteur) REFERENCES Utilisateur (id) ON DELETE CASCADE ON UPDATE CASCADE"))
	    private Utilisateur utilisateur;
	    
	    @Column(name = "texte")
	    private String texte;
	    
	    
	    
	    
	    public Commentaire() {
			super();
			// TODO Auto-generated constructor stub
		}

		public Commentaire(Long id_cmnt, Produit produit, Utilisateur utilisateur, String texte, LocalDate date_cmnt) {
			super();
			this.id_cmnt = id_cmnt;
			this.produit = produit;
			this.utilisateur = utilisateur;
			this.texte = texte;
			this.date_cmnt = date_cmnt;
		}

		public Long getId_cmnt() {
			return id_cmnt;
		}

		public void setId_cmnt(Long id_cmnt) {
			this.id_cmnt = id_cmnt;
		}

		public Produit getProduit() {
			return produit;
		}

		public void setProduit(Produit produit) {
			this.produit = produit;
		}

		public Utilisateur getUtilisateur() {
			return utilisateur;
		}

		public void setUtilisateur(Utilisateur utilisateur) {
			this.utilisateur = utilisateur;
		}

		public String getTexte() {
			return texte;
		}

		public void setTexte(String texte) {
			this.texte = texte;
		}

		public LocalDate getDate_cmnt() {
			return date_cmnt;
		}

		public void setDate_cmnt(LocalDate date_cmnt) {
			this.date_cmnt = date_cmnt;
		}

		@Column(name = "date_cmnt")
	    private LocalDate date_cmnt;
		
		
}
