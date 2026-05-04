package com.example.Ecommerce.model;

import java.io.Serializable;

import jakarta.persistence.*;

@Entity
@Table(name = "evaluation")
public class Evaluation implements Serializable {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_eval")
    private Long idEval;
    
    @ManyToOne
    @JoinColumn(name = "id_prod", referencedColumnName = "id_prod", nullable = false, 
                foreignKey = @ForeignKey(name = "FKproduitEvaluer", 
                                         foreignKeyDefinition = "FOREIGN KEY (id_prod) REFERENCES Produit (id_prod) ON DELETE CASCADE ON UPDATE CASCADE"))
    private Produit produit;

   
    @ManyToOne
    @JoinColumn(name = "id", referencedColumnName = "id", nullable = false, 
                foreignKey = @ForeignKey(name = "FKutilEvaluer", 
                                         foreignKeyDefinition = "FOREIGN KEY (id) REFERENCES Utilisateur (id) ON DELETE CASCADE ON UPDATE CASCADE"))
    private Utilisateur utilisateur;

   
   
    

	@Column(name = "note")
    private int note; 
	
	
	public Evaluation() {
		super();
		// TODO Auto-generated constructor stub
	}
	public Evaluation(Long idEval, Produit produit, Utilisateur utilisateur, int note) {
		super();
		this.idEval = idEval;
		this.produit = produit;
		this.utilisateur = utilisateur;
		this.note = note;
	}

	public Long getIdEval() {
		return idEval;
	}
	public void setIdEval(Long idEval) {
		this.idEval = idEval;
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
	public int getNote() {
		return note;
	}
	public void setNote(int note) {
		this.note = note;
	}

    
}