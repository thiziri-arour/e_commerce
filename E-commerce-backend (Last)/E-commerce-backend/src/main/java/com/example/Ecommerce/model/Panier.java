package com.example.Ecommerce.model;

import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "panier")
public class Panier implements Serializable {
	private static final long serialVersionUID = 1L;
	
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_panier;

//    @OneToOne(cascade = CascadeType.REMOVE, fetch = FetchType.LAZY, orphanRemoval = true)
//    @JoinColumn(name = "client", referencedColumnName = "id")
//    @JsonIgnoreProperties({"hibernateLazyInitializer"})
//    @OnDelete(action = OnDeleteAction.CASCADE)
//    private Utilisateur client;


    @ManyToOne
    @JoinColumn(name = "client", referencedColumnName = "id", nullable = false, 
                foreignKey = @ForeignKey(name = "fkPanierUser", 
                                         foreignKeyDefinition = "FOREIGN KEY (client) REFERENCES Utilisateur (id) ON DELETE CASCADE ON UPDATE CASCADE"))
    private Utilisateur client;
    
    @Column(name = "prix_total")
    private int prix_total;
    
    public Panier() {
        // Default constructor
    }

    public Panier(Utilisateur client) {
        this.client = client;
    }

    public Long getId_panier() {
        return id_panier;
    }

    public void setId_panier(Long id_panier) {
        this.id_panier = id_panier;
    }

    public Utilisateur getClient() {
        return client;
    }

    public void setClient(Utilisateur client) {
        this.client = client;
    }

	public int getPrix_total() {
		return prix_total;
	}

	public void setPrix_total(int prix_total) {
		this.prix_total = prix_total;
	}
    
    
    
}