package com.example.Ecommerce.model;


import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "ImageProd")
public class ImagesProd {

    @Id
    @Column(name = "id_img")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_img;
    @Column(name = "imageURL")
    private String imageURL;
    @Column(name = "type")
    private String type;

    	
    
    @ManyToOne
    @JoinColumn(name = "id_prod", referencedColumnName = "id_prod", nullable = false, 
                foreignKey = @ForeignKey(name = "FKimgsprod", 
                foreignKeyDefinition = "FOREIGN KEY (id_prod) REFERENCES Produit (id_prod) ON DELETE CASCADE ON UPDATE CASCADE"))
    private Produit produit;

     
    
    
    

	public Long getId_img() {
		return id_img;
	}
	public void setId_img(Long id_img) {
		this.id_img = id_img;
	}
	

	
	public String getImageURL() {
		return imageURL;
	}
	public void setImageURL(String imageURL) {
		this.imageURL = imageURL;
	}

	public ImagesProd(Long id_img, String imageURL, String type, Produit produit) {
		super();
		this.id_img = id_img;
		this.imageURL = imageURL;
		this.type = type;
		this.produit = produit;
	}
	public ImagesProd() {
		super();
		// TODO Auto-generated constructor stub
	}
	public String getType() {
		return type;
	}
	public void setType(String type) {
		this.type = type;
	}
	public Produit getProduit() {
		return produit;
	}
	public void setProduit(Produit produit) {
		this.produit = produit;
	}
    


}