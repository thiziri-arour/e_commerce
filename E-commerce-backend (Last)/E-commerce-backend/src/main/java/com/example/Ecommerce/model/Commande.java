package com.example.Ecommerce.model;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.Date;

import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Entity
@Table(name = "commande")
public class Commande implements Serializable {
	private static final long serialVersionUID = 1L;
	
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_cmd;

    @ManyToOne(cascade = CascadeType.REMOVE, fetch = FetchType.LAZY)
    @JoinColumn(name = "client", referencedColumnName = "id")
    @JsonIgnoreProperties({"hibernateLazyInitializer"})
    @OnDelete(action = OnDeleteAction.CASCADE)
    private Utilisateur client;
    
    @Column(name = "date_cmd")
    private LocalDateTime date_cmd;
    
    @Column(name = "meth_payement")
    private String meth_payement;
    
    @Column(name = "meth_livraison")
    private String meth_livraison;
    
    @Column(name = "total_cmd")
    private int total_cmd;
    
    @Column(name = "adr_livraison")
    private String adr_livraison;
    
    
    @Column(name = "livreur")
    private String livreur;
    
    
    

	public Commande(Utilisateur client, String meth_payement,
			String meth_livraison, String adr_livraison) {
		super();
		this.client = client;
		this.date_cmd = LocalDateTime.now();
		this.meth_payement = meth_payement;
		this.meth_livraison = meth_livraison;
		this.adr_livraison = adr_livraison;
	}
	
	

	public Commande() {
		super();
		// TODO Auto-generated constructor stub
	}



	public Long getId_cmd() {
		return id_cmd;
	}

	public void setId_cmd(Long id_cmd) {
		this.id_cmd = id_cmd;
	}

	public Utilisateur getClient() {
		return client;
	}

	public void setClient(Utilisateur client) {
		this.client = client;
	}

	public LocalDateTime getDate_cmd() {
		return date_cmd;
	}

	public void setDate_cmd(LocalDateTime date_cmd) {
		this.date_cmd = date_cmd;
	}

	public String getMeth_payement() {
		return meth_payement;
	}

	public void setMeth_payement(String meth_payement) {
		this.meth_payement = meth_payement;
	}

	public String getMeth_livraison() {
		return meth_livraison;
	}

	public void setMeth_livraison(String meth_livraison) {
		this.meth_livraison = meth_livraison;
	}

	public int getTotal_cmd() {
		return total_cmd;
	}

	public void setTotal_cmd(int total_cmd) {
		this.total_cmd = total_cmd;
	}

	public String getAdr_livraison() {
		return adr_livraison;
	}

	public void setAdr_livraison(String adr_livraison) {
		this.adr_livraison = adr_livraison;
	}



	public String getLivreur() {
		return livreur;
	}

	public void setLivreur(String livreur) {
		this.livreur = livreur;
	}








    
    
    

    

    
    
}   