package com.example.Ecommerce.model;

import java.io.Serializable;

import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name = "ListeFavoris")
public class ListeFavoris implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    
    @ManyToOne
    @JoinColumn(name = "client", referencedColumnName = "id", nullable = false, 
                foreignKey = @ForeignKey(name = "fkFavUser", 
                                         foreignKeyDefinition = "FOREIGN KEY (client) REFERENCES Utilisateur (id) ON DELETE CASCADE ON UPDATE CASCADE"))
    private Utilisateur client;


    
    //*******

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "produit")
    @JsonIgnoreProperties({"hibernateLazyInitializer"})
    private Produit produit;



	public ListeFavoris(Long id, Utilisateur client, Produit produit) {
		super();
		this.id = id;
		this.client = client;
		this.produit = produit;
	}



	public ListeFavoris() {
		super();
		// TODO Auto-generated constructor stub
	}



	public Long getId() {
		return id;
	}



	public void setId(Long id) {
		this.id = id;
	}



	public Utilisateur getClient() {
		return client;
	}



	public void setClient(Utilisateur client) {
		this.client = client;
	}



	public Produit getProduit() {
		return produit;
	}



	public void setProduit(Produit produit) {
		this.produit = produit;
	}

    

    
}