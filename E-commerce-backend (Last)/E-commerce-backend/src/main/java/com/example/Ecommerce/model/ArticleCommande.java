package com.example.Ecommerce.model;

import java.io.Serializable;
import java.util.Date;

import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import com.example.Ecommerce.model.Commande;
import com.example.Ecommerce.model.Produit;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name = "ArticleCommande")
public class ArticleCommande implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(cascade = CascadeType.REMOVE, fetch = FetchType.LAZY)
    @JoinColumn(name = "commande", referencedColumnName = "id_cmd")
    @JsonIgnoreProperties({"hibernateLazyInitializer"})
    @OnDelete(action = OnDeleteAction.CASCADE)
    private Commande commande;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "produit")
    @JsonIgnoreProperties({"hibernateLazyInitializer"})
    private Produit produit;

    @Column(name = "quantite")
    private int quantite;
    
    @Column(name = "etat")
    private String etat;
    
    @Column(name = "size", nullable = true)
    private String size;
    
    @Column(name = "date_livraison_estimee", nullable = true)
    private Date date_livraison_estimee;

	public Date getDate_livraison_estimee() {
		return date_livraison_estimee;
	}
	
	public void setDate_livraison_estimee(Date date_livraison_estimee) {
		this.date_livraison_estimee = date_livraison_estimee;
	}
	public String getSize() {
		return size;
	}
	public void setSize(String size) {
		this.size = size;
	}
	public ArticleCommande(Long id, Commande commande, Produit produit, int quantite) {
		super();
		this.id = id;
		this.commande = commande;
		this.produit = produit;
		this.quantite = quantite;
		this.etat = "en attente";
	}
	public ArticleCommande( Commande commande, Produit produit, int quantite) {
		super();
		this.commande = commande;
		this.produit = produit;
		this.quantite = quantite;
		this.etat = "en attente";
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Commande getCommande() {
		return commande;
	}

	public void setCommande(Commande commande) {
		this.commande = commande;
	}

	public Produit getProduit() {
		return produit;
	}

	public void setProduit(Produit produit) {
		this.produit = produit;
	}

	public int getQuantite() {
		return quantite;
	}

	public void setQuantite(int quantite) {
		this.quantite = quantite;
	}

	public String getEtat() {
		return etat;
	}

	public void setEtat(String etat) {
		this.etat = etat;
	}
	public ArticleCommande() {
		super();
		// TODO Auto-generated constructor stub
	}
	public ArticleCommande( Commande commande, Produit produit, int quantite, String etat, String size) {
		super();
		this.id = id;
		this.commande = commande;
		this.produit = produit;
		this.quantite = quantite;
		this.etat = etat;
		this.size = size;
	}

	public ArticleCommande(Long id, Commande commande, Produit produit, int quantite , String size) {
		super();
		this.id = id;
		this.commande = commande;
		this.produit = produit;
		this.quantite = quantite;
		this.etat = "en attente";
		this.size = size;
	}
	
	

    
	
    

}