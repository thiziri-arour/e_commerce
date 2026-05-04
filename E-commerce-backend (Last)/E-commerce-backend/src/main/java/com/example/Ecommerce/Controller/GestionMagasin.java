package com.example.Ecommerce.Controller;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import com.example.Ecommerce.model.Magasin;
import com.example.Ecommerce.model.Utilisateur;
import com.example.Ecommerce.repository.MagasinRepository;
import com.example.Ecommerce.repository.UtilisateurRepository;

import jakarta.persistence.EntityNotFoundException;


@RestController
@CrossOrigin("http://localhost:3000")

public class GestionMagasin {
	
	@Autowired
    private MagasinRepository magasinRepository;
	
	@Autowired
    private UtilisateurRepository utilisateurRepository;
	
	@GetMapping("/myMagasin")
	public List<Magasin> getMagasins() {
	    return magasinRepository.findAllMagasins();
	}
	
	@GetMapping("/myMagasin/{userId}")
    public Magasin getMyMagasin(@PathVariable("userId") Long userId) {
        return magasinRepository.findMyMagasin(userId);
    }
	
	@GetMapping("/userMagasin/{magasinId}")
	public List<Utilisateur> getUserByMagasin(@PathVariable("magasinId") Long magasinId) {
	    return utilisateurRepository.findUtilisateursByMagasin(magasinId);
	}
	
	@GetMapping("/magasins")
	public List<Object[]> getAllMagasinsWithUsers() {
	    return magasinRepository.findAllMagasinsWithUsers();
	}

	
	@PutMapping("/myMagasin/{magasinId}/updateImage")
	public void updateMagasinImage(@PathVariable("magasinId") Long magasinId, @RequestBody Map<String, String> request) {
	    Magasin magasin = magasinRepository.findById(magasinId).orElseThrow(EntityNotFoundException::new);
	    magasin.setImageM(request.get("imageM"));
	    magasinRepository.save(magasin);
	}

	@PutMapping("/myMagasin/{magasinId}/updateMagasinInfo")
    public void updateMagasinInfo(@PathVariable("magasinId") Long magasinId, @RequestBody Map<String, String> request) {
        Magasin magasin = magasinRepository.findById(magasinId).orElseThrow(EntityNotFoundException::new);
        magasin.setNomMag(request.get("nomMag"));
        magasin.setDescMag(request.get("descMag"));
        magasinRepository.save(magasin);
    }
	
	@PutMapping("/myMagasin/{magasinId}/updateMagInfo")
    public void updateMagInfo(@PathVariable("magasinId") Long magasinId, @RequestBody Map<String, String> request) {
        Magasin magasin = magasinRepository.findById(magasinId).orElseThrow(EntityNotFoundException::new);
        magasin.setAdrMag(request.get("adrMag"));
        magasin.setNumtelMag(request.get("numtelMag"));
        magasin.setEmailMag(request.get("emailMag"));
        magasin.setVille(request.get("ville"));
        magasinRepository.save(magasin);
    }
	
	@DeleteMapping("/magasin/{idMag}")
	String deleteCategorie(@PathVariable Long idMag) {
	    List<Utilisateur> utilisateurs = magasinRepository.findUtilisateursByMagasin(idMag);
	    for (Utilisateur utilisateur : utilisateurs) {
	        utilisateurRepository.delete(utilisateur);
	    }
	    magasinRepository.deleteById(idMag);
	    return "Magasin with id " + idMag + " has been deleted successfully.";
	}
	
	@GetMapping("/Magasin/{magasinId}")
public Magasin getMagasin(@PathVariable("magasinId") Long magasinId) {
    return magasinRepository.findById(magasinId)
            .orElseThrow(() -> new EntityNotFoundException("Magasin not found with id: " + magasinId));
}





@PutMapping("/magasin/{magasinId}/addPoints")
public ResponseEntity<Magasin> addPointsToMagasin(@PathVariable Long magasinId, @RequestBody Map<String, Integer> requestBody) {
    Magasin magasin = magasinRepository.findById(magasinId)
            .orElseThrow(() -> new EntityNotFoundException("Magasin not found with id: " + magasinId));

    int pointsToAdd = requestBody.get("points");
    magasin.setPoints(magasin.getPoints() + pointsToAdd);
    Magasin updatedMagasin = magasinRepository.save(magasin);

    return ResponseEntity.ok(updatedMagasin);
}














}
