package com.example.Ecommerce.model;

import java.io.Serializable;
import java.sql.Date;


import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.ArrayList;


@Entity
@Table(name = "produit")
public class Produit implements Serializable {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_prod")
    private Long id_prod;
    
    
    
    @ManyToOne
    @JoinColumn(name = "id_souscat", referencedColumnName = "id_souscat", 
                foreignKey = @ForeignKey(name = "sousCategorie_fk", 
                foreignKeyDefinition = "FOREIGN KEY (id_souscat) REFERENCES sous_categorie (id_souscat) ON DELETE CASCADE ON UPDATE CASCADE"))
    private SousCategorie sousCategorie;
    
    @Column(name = "nom_prod")
    private String nom_prod;
    
    
    
    @Column(name = "size")
    private String size;
    
    @Column(name = "stock")
    private String stock;
    
    @Column(name = "description_prod", length = 700)
    private String description_prod;
    
    @Column(name = "fiche_tech", length = 1000)
    private String fiche_tech;
    
    @Column(name = "marque")
    private String marque;
    
    @Column(name = "modele")
    private String modele;
    
    
    @Column(name = "prix_prod")
    private int prix_prod;
    
    @Column(name = "prix_promo")
    private int prix_promo;
    
    
    
    @Column(name = "motCle")
    private String motCle;
    
    @Column(name = "dateCreation")
    private LocalDate dateCreation;
    
    @ManyToOne
    @JoinColumn(name = "magasin", referencedColumnName = "id_mag", nullable = false,
                foreignKey = @ForeignKey(name = "magasin_fk",
                foreignKeyDefinition = "FOREIGN KEY (magasin) REFERENCES magasin (id_mag) ON DELETE CASCADE ON UPDATE CASCADE"))
    private Magasin magasin;
    
    
    @Column(name = "note_evals")
    private double note_evals;
    
    @Column(name = "nb_signalProd")
    private int nb_signalProd;
    
    

	





	





	public Long getId_prod() {
		return id_prod;
	}
	


	@OneToMany(mappedBy = "produit", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
	private List<ImagesProd> imagesProd = new ArrayList<>();


	
	
	
	
	
	



public Produit() {
	
}





	public Produit(Long id_prod,  String nom_prod, String couleur, String size, String stock,
		String description_prod, String fiche_tech, String marque, String modele, int prix_prod,
		int prix_promo, String motCle, LocalDate dateCreation, Magasin magasin,
		double note_evals, int nb_signalProd) {
	super();
	this.id_prod = id_prod;
	this.nom_prod = nom_prod;
	this.size = size;
	this.stock = stock;
	this.description_prod = description_prod;
	this.fiche_tech = fiche_tech;
	this.marque = marque;
	this.modele = modele;
	this.prix_prod = prix_prod;
	this.prix_promo = prix_promo;
	this.motCle = motCle;
	this.dateCreation = dateCreation;
	this.magasin = magasin;
	this.note_evals = note_evals;
	this.nb_signalProd = nb_signalProd;
}





	public void setId_prod(Long id_prod) {
		this.id_prod = id_prod;
	}

	

	

	public SousCategorie getSousCategorie() {
		return sousCategorie;
	}

	public void setSousCategorie(SousCategorie sousCategorie) {
		this.sousCategorie = sousCategorie;
	}

	public String getNom_prod() {
		return nom_prod;
	}

	public void setNom_prod(String nom_prod) {
		this.nom_prod = nom_prod;
	}

	

	public String getDescription_prod() {
		return description_prod;
	}

	public void setDescription_prod(String description_prod) {
		this.description_prod = description_prod;
	}

	public String getFiche_tech() {
		return fiche_tech;
	}

	public void setFiche_tech(String fiche_tech) {
		this.fiche_tech = fiche_tech;
	}

	public String getMarque() {
		return marque;
	}

	public void setMarque(String marque) {
		this.marque = marque;
	}

	public String getModele() {
		return modele;
	}

	public void setModele(String modele) {
		this.modele = modele;
	}

	

	public int getPrix_prod() {
		return prix_prod;
	}

	public void setPrix_prod(int prix_prod) {
		this.prix_prod = prix_prod;
	}

	public int getPrix_promo() {
		return prix_promo;
	}

	public void setPrix_promo(int prix_promo) {
		this.prix_promo = prix_promo;
	}

	

	

	public String getMotCle() {
		return motCle;
	}

	public void setMotCle(String motCle) {
		this.motCle = motCle;
	}

	public LocalDate getDateCreation() {
		return dateCreation;
	}

	public void setDateCreation(LocalDate dateCreation) {
		this.dateCreation = dateCreation;
	}

	public Magasin getMagasin() {
		return magasin;
	}

	public void setMagasin(Magasin magasin) {
		this.magasin = magasin;
	}

	public double getNote_evals() {
		return note_evals;
	}

	public void setNote_evals(double note_evals) {
		this.note_evals = note_evals;
	}

	public int getNb_signalProd() {
		return nb_signalProd;
	}

	public void setNb_signalProd(int nb_signalProd) {
		this.nb_signalProd = nb_signalProd;
	}

	


	public String getSize() {
		return size;
	}


	public void setSize(String size) {
		this.size = size;
	}


	public String getStock() {
		return stock;
	}


	public void setStock(String stock) {
		this.stock = stock;
	}








		
	
	
    
}
