package com.example.Ecommerce.model;


import jakarta.persistence.*;
import java.io.Serializable;
import java.util.List;
import java.util.ArrayList;



@Entity
@Table(name = "magasin")
public class Magasin implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_mag")
    private Long idMag;

    

	@Column(name = "nom_mag")
    private String nomMag;

    @Column(name = "adr_mag")
    private String adrMag;

    @Column(name = "numtel_mag")
    private String numtelMag;

    @Column(name = "email_mag")
    private String emailMag;

    @Column(name = "desc_mag")
    private String descMag;

    @Column(name = "nb_signalMag")
    private String nbSignalMag;

    @Column(name = "ville")
    private String ville;

    @Column(name = "eval_mag")
    private Integer evalMag;

    @Column(name = "imageM")
    private String imageM;
    public String getImageM() {
		return imageM;
	}
    @Column(name = "points")
    private Integer points;
	public void setImageM(String imageM) {
		this.imageM = imageM;
	}

	// Default constructor
    public Magasin() {}

    // Constructor with all fields
    public Magasin(Long idMag, String nomMag, String adrMag, String numtelMag, String emailMag, 
    String descMag, String nbSignalMag, String ville, Integer evalMag, String imageM, Integer points) {
        this.idMag = idMag;
        this.nomMag = nomMag;
        this.adrMag = adrMag;
        this.numtelMag = numtelMag;
        this.emailMag = emailMag;
        this.descMag = descMag;
        this.nbSignalMag = nbSignalMag;
        this.ville = ville;
        this.evalMag = evalMag;
        this.imageM = imageM;
        this.points = points;
}
    // Getters and Setters
    public Long getIdMag() {
        return idMag;
    }

    public void setIdMag(Long idMag) {
        this.idMag = idMag;
    }

    public String getNomMag() {
        return nomMag;
    }

    public void setNomMag(String nomMag) {
        this.nomMag = nomMag;
    }

    public String getAdrMag() {
        return adrMag;
    }

    public void setAdrMag(String adrMag) {
        this.adrMag = adrMag;
    }

    public String getNumtelMag() {
        return numtelMag;
    }

    public void setNumtelMag(String numtelMag) {
        this.numtelMag = numtelMag;
    }

    public String getEmailMag() {
        return emailMag;
    }

    public void setEmailMag(String emailMag) {
        this.emailMag = emailMag;
    }

    public String getDescMag() {
        return descMag;
    }

    public void setDescMag(String descMag) {
        this.descMag = descMag;
    }

    public String getNbSignalMag() {
        return nbSignalMag;
    }

    public void setNbSignalMag(String nbSignalMag) {
        this.nbSignalMag = nbSignalMag;
    }

    public String getVille() {
        return ville;
    }

    public void setVille(String ville) {
        this.ville = ville;
    }

    public Integer getEvalMag() {
        return evalMag;
    }

    public void setEvalMag(Integer evalMag) {
        this.evalMag = evalMag;
    }
    
    public Integer getPoints() {
        return points;
    }

    public void setPoints(Integer points) {
        this.points = points;
    }
	//
    @OneToMany(mappedBy = "magasin")
    private List<EmployeMagasin> employeMagasins = new ArrayList<>();
    
    @OneToMany(mappedBy = "magasin")
    private List<Produit> produits = new ArrayList<>();

    
    
}


