package com.example.Ecommerce.model;

import java.io.Serializable;

import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name = "ArticlePanier")
public class ArticlePanier implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    //*******

//    @ManyToOne(cascade = CascadeType.REMOVE, fetch = FetchType.LAZY)
//    @JoinColumn(name = "panier", referencedColumnName = "id_panier")
//    @JsonIgnoreProperties({"hibernateLazyInitializer"})
//    @OnDelete(action = OnDeleteAction.CASCADE)
//    private Panier panier;
    
    @ManyToOne
    @JoinColumn(name = "panier", referencedColumnName = "id_panier", nullable = false, 
                foreignKey = @ForeignKey(name = "fkPanierArticl", 
                                         foreignKeyDefinition = "FOREIGN KEY (panier) REFERENCES Panier (id_panier) ON DELETE CASCADE ON UPDATE CASCADE"))
    private Panier panier;
    
    //*******

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "produit")
    @JsonIgnoreProperties({"hibernateLazyInitializer"})
    private Produit produit;

    @Column(name = "quantite")
    private int quantite;

    // Add additional fields and methods as needed

    public ArticlePanier() {
        // Default constructor
    }
    
    @Column(name = "size")
    private String size;
    

    public String getSize() {
		return size;
	}




	public void setSize(String size) {
		this.size = size;
	}




	public ArticlePanier(Long id, Panier panier, Produit produit, int quantite) {
		super();
		this.id = id;
		this.panier = panier;
		this.produit = produit;
		this.quantite = quantite;
	}




	public ArticlePanier(Panier panier, Produit produit, int quantite) {
        this.panier = panier;
        this.produit = produit;
        this.quantite = quantite;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Panier getPanier() {
        return panier;
    }

    public void setPanier(Panier panier) {
        this.panier = panier;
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
}