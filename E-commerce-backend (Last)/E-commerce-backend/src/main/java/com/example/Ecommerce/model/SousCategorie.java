package com.example.Ecommerce.model;

import java.io.Serializable;
import jakarta.persistence.*;

@Entity
@Table(name = "sous_categorie")
public class SousCategorie implements Serializable {

    /**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_souscat")
    private Long idSousCat;

    @Column(name = "nom_souscat", nullable = false)
    private String nomSousCat;

    @ManyToOne
    @JoinColumn(name = "id_cat", referencedColumnName = "id_cat", nullable = false, 
                foreignKey = @ForeignKey(name = "FKkt4ox06udrrtml4hdoylqqh0w", 
                                         foreignKeyDefinition = "FOREIGN KEY (id_cat) REFERENCES Categorie (id_cat) ON DELETE CASCADE ON UPDATE CASCADE"))
    private Categorie categorie;

    public SousCategorie() {}

    public SousCategorie(Long idSousCat, String nomSousCat, Categorie categorie) {
        this.idSousCat = idSousCat;
        this.nomSousCat = nomSousCat;
        this.categorie = categorie;
    }

    public Long getIdSousCat() {
        return idSousCat;
    }

    public void setIdSousCat(Long idSousCat) {
        this.idSousCat = idSousCat;
    }

    public String getNomSousCat() {
        return nomSousCat;
    }

    public void setNomSousCat(String nomSousCat) {
        this.nomSousCat = nomSousCat;
    }

    public Categorie getCategorie() {
        return categorie;
    }

    public void setCategorie(Categorie categorie) {
        this.categorie = categorie;
    }

	
}
