package com.example.Ecommerce.Controller;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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
import com.example.Ecommerce.model.MagasinDTO;
import com.example.Ecommerce.model.UtilisateurDTO;

import com.example.Ecommerce.model.Messages;
import com.example.Ecommerce.model.Utilisateur;
import com.example.Ecommerce.repository.MagasinRepository;
import com.example.Ecommerce.repository.MessagesReposiroty;
import com.example.Ecommerce.repository.ProductRepository;
import com.example.Ecommerce.repository.UtilisateurRepository;
import com.example.Ecommerce.exeption.ResourceNotFoundException;
import org.springframework.web.server.ResponseStatusException;

@RestController
@CrossOrigin(origins = "http://localhost:3000", maxAge = 3600)





public class GestionAdministrativeDesUtilisateurs {
	 @Autowired
	    private UtilisateurRepository accountRepository;
	 @Autowired
	    private MessagesReposiroty messagesReposiroty;
	 @Autowired
	    private ProductRepository productRepository;
	 
		@Autowired
		private UtilisateurRepository utilisateurRepository;

		@Autowired
		private MagasinRepository magasinRepository;


	







// partie client to see messages to magasin 

        
		@PostMapping("/sendMessage/{magasinId}/{userId}")
public ResponseEntity<Messages> sendMessage(
        @PathVariable("magasinId") Long magasinId,
        @PathVariable("userId") Long userId,
        @RequestBody Messages message
) {
    Utilisateur emetteur = utilisateurRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

    Magasin recepteur = magasinRepository.findById(magasinId)
            .orElseThrow(() -> new ResourceNotFoundException("Magasin not found with id: " + magasinId));

    message.setId_emetteur(emetteur);
    message.setId_recepteur(recepteur);
    message.setType("client-artisan");
    message.setDate_envoi(LocalDate.now());

    Messages savedMessage = messagesReposiroty.save(message);
    return ResponseEntity.ok(savedMessage);
}
	




@GetMapping("/api/magasins/user/{userId}/messages")
public ResponseEntity<List<MagasinDTO>> getMagasinsWithMessagesForUser(@PathVariable Long userId) {
    List<MagasinDTO> magasinDTOs = messagesReposiroty.findMagasinsWithMessagesForUser(userId);
    return ResponseEntity.ok(magasinDTOs);
}





@GetMapping("/messages/{magasinId}/{userId}")
public ResponseEntity<List<Messages>> getMessagesBetween(@PathVariable Long magasinId, @PathVariable Long userId) {
	List<Messages> messages = messagesReposiroty.findMessagesBetween(userId, magasinId);
	return ResponseEntity.ok(messages);
}


// partie magasin to see users it talked with and and see messages and send them





@GetMapping("/magasin/{magasinId}/clients")
public ResponseEntity<List<String>> getClientsWhoSentMessagesToMagasin(@PathVariable Long magasinId) {
    Magasin magasin = magasinRepository.findById(magasinId)
            .orElseThrow(() -> new ResourceNotFoundException("Magasin not found with id: " + magasinId));

    List<Utilisateur> clients = messagesReposiroty.findUsersWhoSentMessagesToMagasin(magasinId);
    List<String> usernames = clients.stream()
            .map(Utilisateur::getNom_utilisateur)
            .collect(Collectors.toList());

    return ResponseEntity.ok(usernames);
}










@PostMapping("/sendMessageFromMagasinToUser/{magasinId}/{userId}")
public ResponseEntity<Messages> sendMessageartisanClient(
        @PathVariable("magasinId") Long magasinId,
        @PathVariable("userId") Long userId,
        @RequestBody Messages message
) {
    Utilisateur emetteur = utilisateurRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

    Magasin recepteur = magasinRepository.findById(magasinId)
            .orElseThrow(() -> new ResourceNotFoundException("Magasin not found with id: " + magasinId));

    message.setId_emetteur(emetteur);
    message.setId_recepteur(recepteur);
    message.setType("artisan-client");
    message.setDate_envoi(LocalDate.now());

    Messages savedMessage = messagesReposiroty.save(message);
    return ResponseEntity.ok(savedMessage);
}



@GetMapping("/getUserIdFromUsername/{userName}")
public ResponseEntity<Long> getUserIdFromUsername(@PathVariable String userName) {
    Utilisateur utilisateur = utilisateurRepository.findByNom_utilisateur(userName);
    if (utilisateur == null) {
        return ResponseEntity.notFound().build();
    }
    return ResponseEntity.ok(utilisateur.getId());
}





@GetMapping("/magasin/{magasinId}/messages/{userId}")
public ResponseEntity<List<Messages>> getMessagesWithClient(
    @PathVariable Long magasinId,
    @PathVariable Long userId) {
    List<Messages> messages = messagesReposiroty.findByIdRecepteurIdMagAndIdEmetteurId(magasinId, userId);
    return ResponseEntity.ok(messages);
}







// @GetMapping("/api/magasins/{magasinId}/users")
// public ResponseEntity<List<Utilisateur>> getUsersWhoSentMessagesToMagasin(@PathVariable Long magasinId) {
//     List<Utilisateur> users = messagesReposiroty.findUsersWhoSentMessagesToMagasin(magasinId);
//     return ResponseEntity.ok(users);
// }








// @GetMapping("/message/{magasinId}/{userId}")
// public ResponseEntity<List<Messages>> getMessagesBetweenMagasinAndUser(
//         @PathVariable Long magasinId,
//         @PathVariable Long userId
// ) {
//     Utilisateur user = utilisateurRepository.findById(userId)
//             .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
//     Magasin magasin = magasinRepository.findById(magasinId)
//             .orElseThrow(() -> new ResourceNotFoundException("Magasin not found with id: " + magasinId));

//     List<Messages> messages = messagesReposiroty.findByIdEmetteurAndIdRecepteur(user, magasin);
//     return ResponseEntity.ok(messages);
// }






@PutMapping("/updateCredit/{userId}/{amount}")
public ResponseEntity<String> updateUserCredit(@PathVariable Long userId, @PathVariable int amount) {
    Utilisateur user = utilisateurRepository.findByIduser(userId);
    if (user != null) {
        int newCredit = user.getCredit() + amount;
        user.setCredit(newCredit);
        utilisateurRepository.save(user);
        return ResponseEntity.ok("User credit updated successfully");
    } else {
        return ResponseEntity.notFound().build();
    }
}











































	@GetMapping("/utilisateurs")
    List<Utilisateur>getAllUser(){
    	return accountRepository.findAll();
    }
	
	@DeleteMapping("/DeleteUser/{id}")
	public void deleteUser(@PathVariable("id") Long id) {
	    accountRepository.deleteById(id);
	}
	
	
	@PutMapping("/BloquerDebloquerUser/{id}")
	public void bloquerUtilisateur(@PathVariable Long id, @RequestBody Utilisateur utilisateur) {
	    Utilisateur user = accountRepository.findById(id)
	            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
	    user.setEtat(utilisateur.getEtat());
	    accountRepository.save(user);
	}
	
	  
	  @PostMapping("/getEtat/{id}")
	  public String getEtat(@PathVariable Long id) {
	      Utilisateur user = accountRepository.findById(id)
	              .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
	      return user.getEtat();
	      
	  }
	  
	  
	  @PutMapping("/ChangerRole/{id}")
		public void changerRole(@PathVariable Long id, @RequestBody Utilisateur utilisateur) {
		    Utilisateur user = accountRepository.findById(id)
		            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
		    user.setRole(utilisateur.getRole());
		    accountRepository.save(user);
		}
	  
	  //Statistique
	  @GetMapping("/NemberUtilisateur")
	  public Long getNumberOfUsers() {
	      return accountRepository.getNumberOfUsers();
	  }
	    
	   @GetMapping("/NemberUtilisateurBloque") 
	     public Long getNemberUtilisateurBloque() { 
	         return accountRepository.NemberUtilisateurBloque(); 
	     }  
	    
	   @GetMapping("/NemberMagasin") 
	     public Long getNemberMagasin() { 
	         return accountRepository.NemberMagasin(); 
	     }  
	    
	   @GetMapping("/proprietaireMagasin") 
	     public Long getproprietaireMagasin() { 
	         return accountRepository.ProprietaireMagasin(); 
	     }  
	    
	   @GetMapping("/NemberProduit") 
	     public Long getNemberProduit() { 
	         return productRepository.NemberProduit(); 
	     }  
	    
	   @GetMapping("/Date_inscription") 
	     public List<Map<String, Object>> getDate_inscription() { 
	         return accountRepository.Date_inscription(); 
	     }  
	    
	   @GetMapping("/AllVille") 
	     public List<Map<String, Object>> getAllVille() { 
	         return accountRepository.AllVille(); 
	     }
	   @PutMapping("/signalerClient/{id}")
		public Optional<Object> signalerClient(@PathVariable Long id) {
		    return accountRepository.findById(id).map(utilisateur -> {
		    	utilisateur.setNb_signal(utilisateur.getNb_signal() + 1);
		        return accountRepository.save(utilisateur);
		    });
		}

}
