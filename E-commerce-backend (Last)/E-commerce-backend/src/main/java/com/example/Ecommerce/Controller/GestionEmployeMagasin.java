package com.example.Ecommerce.Controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.example.Ecommerce.model.Categorie;
import com.example.Ecommerce.model.Magasin;
import com.example.Ecommerce.model.Messages;
import com.example.Ecommerce.model.Utilisateur;
import com.example.Ecommerce.repository.EmployeMagasinRepository;
import com.example.Ecommerce.repository.MessagesReposiroty;
import com.example.Ecommerce.repository.UtilisateurRepository;
import com.example.Ecommerce.exeption.ResourceNotFoundException;
import org.springframework.web.server.ResponseStatusException;


@RestController
@CrossOrigin("http://localhost:3000")
public class GestionEmployeMagasin {
	 @Autowired
	    private UtilisateurRepository accountRepository;
	 @Autowired
	    private EmployeMagasinRepository employeMagasinRepository;
	 @Autowired
	    private UtilisateurRepository utilisateurRepository;
	 
	
	
	  
	  
	  @PutMapping("/ChangerRoleGest/{idprop}/{id}")
		public void changerRole(@PathVariable Long idprop,@PathVariable Long id, @RequestBody Utilisateur utilisateur) {
		  
		  	Magasin mag = (employeMagasinRepository.findByUtilisateur(utilisateurRepository.findByIduser(idprop))).getMagasin();
		    Utilisateur user = accountRepository.findById(id)
		            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
		    user.setRole(utilisateur.getRole());
		    accountRepository.save(user);
		    employeMagasinRepository.save(mag,user);
		    
		}


}
