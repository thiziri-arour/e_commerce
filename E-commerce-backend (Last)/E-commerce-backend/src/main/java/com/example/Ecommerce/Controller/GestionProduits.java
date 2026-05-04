package com.example.Ecommerce.Controller;

import java.sql.Date;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.Ecommerce.model.ImagesProd;
import com.example.Ecommerce.model.Produit;
import com.example.Ecommerce.model.Utilisateur;
import com.example.Ecommerce.repository.ArticlePanierRepository;
import com.example.Ecommerce.repository.ImagesProdRepository;
import com.example.Ecommerce.repository.PanierRepository;
import com.example.Ecommerce.repository.ProductRepository;
import com.example.Ecommerce.repository.UtilisateurRepository;
import com.example.Ecommerce.service.ProductServices;

import jakarta.validation.Valid;


@RestController
@CrossOrigin("http://localhost:3000") 

public class GestionProduits {
	
	
	@Autowired
	private ProductRepository productRepository;
	
	@Autowired
	private ImagesProdRepository imagesProdRepository;
	
	@Autowired
	PanierRepository panierRepository;
	
	@Autowired
	UtilisateurRepository utilisateurRepository;
	
	@Autowired
	ArticlePanierRepository articlePanierRepository;
	
    @Autowired
    private ProductServices services;
    
    @PostMapping("/addProduit")
    public ResponseEntity<Produit> newProduit(@RequestBody Produit newProduit) {
    	newProduit.setDateCreation(LocalDate.now());
        Produit createdProduit = productRepository.save(newProduit);
        return ResponseEntity.ok().body(createdProduit);
    }
    @GetMapping("/produits")
    List<Produit>getAllProduit(){
    	return productRepository.findAll();
    }
    
    @GetMapping("/produits/{magasin}")
    public ResponseEntity<List<Object[]>> getProductsByMagasin(@PathVariable("magasin") Long magasin) {
        List<Object[]> products = productRepository.findByMagasinId(magasin);
        return ResponseEntity.ok(products);
    }

    @GetMapping("/produit/{id_prod}") 
    public ResponseEntity<List<Object[]>> getProduct(@PathVariable("id_prod") Long id_prod) { 
        List<Object[]> products = productRepository.findProduitWithImagesById(id_prod);
        return ResponseEntity.ok(products);
    }
    @GetMapping("/produitsWithImg")
    List<Object[]>findAllProducts(){
    	return productRepository.findAllProducts();
    }
	@PostMapping("/add-item")
    public ResponseEntity<?> handleProductInsert (@RequestBody Produit product) {
        return services.addProducts(product);
    }
	
	@PutMapping("/produit/{id_prod}")
	Optional<Object> updateProduit(@RequestBody Produit newProduit,@PathVariable Long id_prod) {
		return productRepository.findById(id_prod).map(produit -> {
			produit.setNom_prod(newProduit.getNom_prod());
			produit.setSousCategorie(newProduit.getSousCategorie());
			produit.setSize(newProduit.getSize());
			produit.setStock(newProduit.getStock());
			produit.setDescription_prod(newProduit.getDescription_prod());
			produit.setFiche_tech(newProduit.getFiche_tech());
			produit.setMarque(newProduit.getMarque());
			produit.setModele(newProduit.getModele());
			produit.setPrix_prod(newProduit.getPrix_prod());
			produit.setPrix_promo(newProduit.getPrix_promo());
			produit.setMotCle(newProduit.getMotCle());
			return productRepository.save(produit);
		});
    }

	

	
//    @PostMapping("/add-item")
//    public ResponseEntity<?> handleProductInsert (@RequestBody Produit product) {
//        return services.addProducts(product);
//    }

	@PostMapping("/add-item/images")
	public List<ImagesProd> addImagesToTheProduct(@RequestBody List<ImagesProd> newImages) {
	    return imagesProdRepository.saveAll(newImages);
	}
	
	@DeleteMapping("/produit/{id_prod}")
	String deleteProduit (@PathVariable Long id_prod) {
		productRepository.deleteById(id_prod);
		return "Produit with id "+id_prod+"has been deleted success.";
	}
	
	
	@PutMapping("/signalerProduit/{id_prod}")
	public Optional<Object> signalerProduit(@PathVariable Long id_prod) {
	    return productRepository.findById(id_prod).map(produit -> {
	        produit.setNb_signalProd(produit.getNb_signalProd() + 1);
	        return productRepository.save(produit);
	    });
	}











































































	}

	

    
    

