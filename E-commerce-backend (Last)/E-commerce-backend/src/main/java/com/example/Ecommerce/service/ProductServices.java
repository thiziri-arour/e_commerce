package com.example.Ecommerce.service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.Ecommerce.repository.ProductRepository;
import com.example.Ecommerce.exeption.ProductNotFound;
import com.example.Ecommerce.model.ImagesProd;
import com.example.Ecommerce.model.Produit;

@Service
public class ProductServices {
	
    @Autowired
    private ProductRepository productRepository;
    
    
    private final String DEFAULT_PRODUCTS_IMAGE_URL = "https://res.cloudinary.com/dosaz9hwm/image/upload/v1683886028/E-commerce/uavkrns9ybrxdcohr4ro.png";
    
    public ResponseEntity<?> addProducts(Produit produit){
        try{
        	produit.setSousCategorie(produit.getSousCategorie());
        	produit.setNom_prod(produit.getNom_prod());
        	produit.setDescription_prod(produit.getDescription_prod());
        	produit.setFiche_tech(produit.getFiche_tech());
        	produit.setMarque(produit.getMarque());
        	produit.setModele(produit.getModele());
        	produit.setPrix_prod(produit.getPrix_prod());
        	produit.setPrix_promo(produit.getPrix_promo());
        	produit.setMotCle(produit.getMotCle());
        	produit.setDateCreation(produit.getDateCreation());
        	produit.setMagasin(produit.getMagasin());
        	produit.setNote_evals(produit.getNote_evals());
        	produit.setNb_signalProd(produit.getNb_signalProd());
        	produit.setSize(produit.getSize());
        	produit.setStock(produit.getStock());
            productRepository.save(produit);
            return new ResponseEntity(produit.getId_prod(), HttpStatus.OK);
        }catch (Exception e){
            return new ResponseEntity("Internal Server Error. Try again later", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    

}
