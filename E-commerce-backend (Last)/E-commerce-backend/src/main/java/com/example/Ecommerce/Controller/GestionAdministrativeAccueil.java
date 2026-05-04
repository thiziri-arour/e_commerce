package com.example.Ecommerce.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;


import com.example.Ecommerce.model.Categorie;
import com.example.Ecommerce.model.SousCategorie;
import com.example.Ecommerce.repository.CategorieRepository;
import com.example.Ecommerce.repository.SousCategorieRepository;





@RestController
@CrossOrigin("http://localhost:3000")
public class GestionAdministrativeAccueil {
	//Catégorie
	
	@Autowired
	private CategorieRepository categorieRepository;
	
	@PostMapping("/categorieAdd")
	Categorie newCategorie(@RequestBody Categorie newCategorie) {
		return categorieRepository.save(newCategorie);
	}
	@GetMapping("/categories")
    List<Categorie>getAllCategories(){
    	return categorieRepository.findAll();
    }
	@GetMapping("/categorie/{id_cat}")
	Optional<Categorie> getCategoriesById(@PathVariable Long id_cat) {
	    return categorieRepository.findById( id_cat);
	}
	
	@PutMapping("/categorie/{id_cat}")
	Optional<Object> updateCategorie(@RequestBody Categorie newCategorie,@PathVariable Long id_cat) {
		return categorieRepository.findById(id_cat).map(categorie -> {
			categorie.setNom(newCategorie.getNom());
			categorie.setIcon(newCategorie.getIcon());
			return categorieRepository.save(categorie);
		});
    }
	
	@DeleteMapping("/categorie/{id_cat}")
	String deleteCategorie (@PathVariable Long id_cat) {
		categorieRepository.deleteById(id_cat);
		return "Categorie with id "+id_cat+"has been deleted success.";
	}
	/////////////////////////////Sous_Catégorie
	
	
	
	@Autowired
	private SousCategorieRepository sousCategorieRepository;
	
	@PostMapping("/sousCategorieAdd")
	SousCategorie newSousCategorie(@RequestBody SousCategorie newSousCategorie) {
		return sousCategorieRepository.save(newSousCategorie);
	}
	
	@GetMapping("/sousCategories")
    List<SousCategorie>getAllSousCategories(){
    	return sousCategorieRepository.findAll();
    }
	
	
	
	@GetMapping("/sousCategorie/{id_souscat}")
	Optional<SousCategorie> getSousCategoriesById(@PathVariable Long id_souscat) {
	    return sousCategorieRepository.findById(id_souscat);
	}
	
	@PutMapping("/sousCategorie/{id_souscat}")
	Optional<Object> updateSousCategorie(@RequestBody SousCategorie newSousCategorie,@PathVariable Long id_souscat) {
		return sousCategorieRepository.findById(id_souscat).map(sousCategorie -> {
			sousCategorie.setNomSousCat(newSousCategorie.getNomSousCat());
			sousCategorie.setCategorie(newSousCategorie.getCategorie());
			return sousCategorieRepository.save(sousCategorie);
		});
    }
	
	@DeleteMapping("/sousCategorie/{id_souscat}")
	String deleteSousCategorie (@PathVariable Long id_souscat) {
		sousCategorieRepository.deleteById(id_souscat);
		return "SousCategorie with id "+id_souscat+"has been deleted success.";
	}
	
	
	
	
}