package com.example.Ecommerce.Controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.UnsupportedEncodingException;
import java.util.List;
import java.util.Optional;

import com.example.Ecommerce.exeption.ResourceNotFoundException;
import com.example.Ecommerce.jwt.JwtTokenUtil;
import com.example.Ecommerce.model.Utilisateur;
import com.example.Ecommerce.model.challenges;
import com.example.Ecommerce.repository.ChallengesRepository;
import com.example.Ecommerce.repository.EmployeMagasinRepository;
import com.example.Ecommerce.repository.MagasinRepository;
import com.example.Ecommerce.repository.PanierRepository;
import com.example.Ecommerce.repository.UtilisateurRepository;
import com.example.Ecommerce.service.AccountServices;
import com.example.Ecommerce.service.RegistrationService;

import jakarta.mail.MessagingException;

import java.util.List;
import java.util.Optional;
import com.example.Ecommerce.service.EmailServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;


import com.example.Ecommerce.auth.*;
import com.example.Ecommerce.jwt.JwtTokenUtil;
import com.example.Ecommerce.model.Utilisateur;
import com.example.Ecommerce.model.Magasin;
import com.example.Ecommerce.model.ChallengeRequest;
import com.example.Ecommerce.model.EmployeMagasin;
import com.example.Ecommerce.model.Panier;
import com.example.Ecommerce.repository.MagasinRepository;
import com.example.Ecommerce.repository.PanierRepository;
import com.example.Ecommerce.repository.UtilisateurRepository;
import com.example.Ecommerce.repository.EmployeMagasinRepository;

import com.example.Ecommerce.service.AccountServices;
import com.example.Ecommerce.service.RegistrationService;
import com.example.Ecommerce.verification.ResendRequest;
import com.example.Ecommerce.verification.ResendResponse;
import com.example.Ecommerce.verification.VerifyResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.repository.query.Param;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

import jakarta.mail.MessagingException;
import jakarta.servlet.http.HttpServletRequest;
import java.io.UnsupportedEncodingException;
import java.util.List;


@RestController
@CrossOrigin("http://localhost:3000")
public class challengesController {

    @Autowired
    private ChallengesRepository challengesRepository;
    
    @Autowired
    private UtilisateurRepository utilisateurRepository;

    @Autowired
    private RegistrationService registrationService;

    @Autowired
    private AccountServices accountServices;

    @Autowired
    private JwtTokenUtil jwtTokenUtil;
    @Autowired
    private MagasinRepository magasinRepository ;
    @Autowired
    private EmployeMagasinRepository employeMagasinRepository ;
    
    @Autowired
    private PanierRepository panierRepository ;
    @Autowired
    private EmailServices emailServices;
    // @PostMapping("/challengesAdd")
    // challenges newChallenge(@RequestBody challenges newChallenge) {
    //     return challengesRepository.save(newChallenge);
    // }
    @PostMapping("/challengeAdd")
    challenges newChallenge(@RequestBody challenges newChallenge) {
        return challengesRepository.save(newChallenge);
    }


    @GetMapping("/challenges")
    List<challenges> getAllChallenges() {
        return challengesRepository.findAll();
    }

    @GetMapping("/challenges/{id_cat}")
    Optional<challenges> getChallengeById(@PathVariable Long id_cat) {
        return challengesRepository.findById(id_cat);
    }

   @PutMapping("/challenges/{id_cat}")
challenges updateChallenge(@RequestBody challenges updatedChallenge, @PathVariable Long id_cat) {
    challenges existingChallenge = challengesRepository.findById(id_cat)
        .orElseThrow(() -> new ResourceNotFoundException("Challenge not found with id: " + id_cat));

    existingChallenge.setNom(updatedChallenge.getNom());
    existingChallenge.setDescription(updatedChallenge.getDescription());

    return challengesRepository.save(existingChallenge);
}
    @DeleteMapping("/challenges/{id_cat}")
    String deleteChallenge(@PathVariable Long id_cat) {
        challengesRepository.deleteById(id_cat);
        return "Challenge with id " + id_cat + " has been deleted successfully.";
    }





@PostMapping("/startChallenge")
public ResponseEntity<String> startChallenge(@RequestBody ChallengeRequest request) {
    Long id_cat = request.getId_cat();
    Optional<challenges> optionalChallenge = challengesRepository.findById(id_cat);
    if (optionalChallenge.isPresent()) {
        challenges challenge = optionalChallenge.get();
        String description = challenge.getDescription(); // Get the description from the challenge object
        List<Utilisateur> artisans = utilisateurRepository.findAllByRole("proprietaireMagasin");
        for (Utilisateur artisan : artisans) {
            try {
                emailServices.sendChallengeEmail(artisan, challenge.getNom(), description);
            } catch (MessagingException | UnsupportedEncodingException e) {
                e.printStackTrace(); // Handle the exception as needed
            }
        }
        return ResponseEntity.ok("Challenge started successfully");
    } else {
        return ResponseEntity.notFound().build();
    }
}


// @PostMapping("/startChallenge")
// public ResponseEntity<String> startChallenge(@RequestBody ChallengeRequest request) {
//     Long id_cat = request.getId_cat();
//     String userDescription = request.getUserDescription();
//     Optional<challenges> optionalChallenge = challengesRepository.findById(id_cat);
//     if (optionalChallenge.isPresent()) {
//         challenges challenge = optionalChallenge.get();
//         String databaseDescription = challenge.getDescription(); // Get the description from the database
//         String combinedDescription = databaseDescription + "\n\n" + userDescription; // Combine both descriptions
//         List<Utilisateur> artisans = utilisateurRepository.findAllByRole("proprietaireMagasin");
//         for (Utilisateur artisan : artisans) {
//             try {
//                 emailServices.sendChallengeEmail(artisan, challenge.getNom(), combinedDescription);
//             } catch (MessagingException | UnsupportedEncodingException e) {
//                 e.printStackTrace(); // Handle the exception as needed
//             }
//         }
//         return ResponseEntity.ok("Challenge started successfully");
//     } else {
//         return ResponseEntity.notFound().build();
//     }
// }


@PutMapping("/resetAllUsersCredit")
public ResponseEntity<String> resetAllUsersCredit() {
    List<Utilisateur> proprietairesMagasin = utilisateurRepository.findAllByRole("proprietaireMagasin");
    for (Utilisateur user : proprietairesMagasin) {
        user.setCredit(0);
    }
    utilisateurRepository.saveAll(proprietairesMagasin);
    return ResponseEntity.ok("Credit reset to 0 for all users with role 'proprietaireMagasin'");
}

























}










 