package com.example.Ecommerce.Controller;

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

import com.example.Ecommerce.model.CarteCredit;
import com.example.Ecommerce.model.Preins;
import com.example.Ecommerce.model.Utilisateur;
import com.example.Ecommerce.repository.CarteCreditRepository;
import com.example.Ecommerce.repository.CategorieRepository;
import com.example.Ecommerce.service.PreinsService;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.mashape.unirest.http.exceptions.UnirestException;





@RestController
@CrossOrigin("http://localhost:3000")
public class GestionPaiement {

	
	@Autowired
	private CarteCreditRepository carteRepository;
	@Autowired
	private PreinsService preinsService;

	
	@PostMapping("/carteAdd")
	CarteCredit addCarte(@RequestBody CarteCredit newCarte) {
		return carteRepository.save(newCarte);
	}
	@GetMapping("/cartes")
    List<CarteCredit>getAllCartes(){
    	return carteRepository.findAll();
    }
	
	@GetMapping("/carte/{id_carte}")
	Optional<CarteCredit> getCategoriesById(@PathVariable Long id_carte) {
	    return carteRepository.findById( id_carte);
	}
	
	@PutMapping("/carte/{id_carte}")
	Optional<Object> updateCategorie(@RequestBody CarteCredit newCarte,@PathVariable Long id_carte) {
		return carteRepository.findById(id_carte).map(carte -> {
			carte.setNum_carte(newCarte.getNum_carte());
			carte.setCredit(newCarte.getCredit());
			return carteRepository.save(carte);
		});
    }
	
	@DeleteMapping("/carte/{id_carte}")
	String deleteCategorie (@PathVariable Long id_carte) {
		carteRepository.deleteById(id_carte);
		return "CarteCredit with id "+id_carte+"has been deleted success.";
	}




 @PostMapping("/initiate-chargili-payment")
    public String createPreinsWithPayment(@RequestBody Preins preins) throws UnirestException, JsonProcessingException {
        return preinsService.createPreinsWithPayment(preins);
    }




















	
}