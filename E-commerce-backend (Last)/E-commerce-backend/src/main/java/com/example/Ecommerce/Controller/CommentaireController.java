package com.example.Ecommerce.Controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Ecommerce.exeption.ResourceNotFoundException;
import com.example.Ecommerce.model.Commentaire;
import com.example.Ecommerce.model.CommentaireDTO;
import com.example.Ecommerce.model.Produit;
import com.example.Ecommerce.model.Utilisateur;
import com.example.Ecommerce.repository.CommentaireRepository;
import com.example.Ecommerce.repository.ProductRepository;
import com.example.Ecommerce.repository.UtilisateurRepository;

import java.time.LocalDate;
@RestController
@RequestMapping("/api/commentaires")
public class CommentaireController {
    private final CommentaireRepository commentaireRepository;
    private final ProductRepository produitRepository;
    private final UtilisateurRepository utilisateurRepository;

    @Autowired
    public CommentaireController(CommentaireRepository commentaireRepository, ProductRepository produitRepository, UtilisateurRepository utilisateurRepository) {
        this.commentaireRepository = commentaireRepository;
        this.produitRepository = produitRepository;
        this.utilisateurRepository = utilisateurRepository;
    }

   @PostMapping("/add/{produitId}/{utilisateurId}")
public ResponseEntity<String> addCommentaire(
    @PathVariable Long produitId,
    @PathVariable Long utilisateurId,
    @RequestBody CommentaireDTO commentaireDTO
) {
    Produit produit = produitRepository.findById(produitId).orElse(null);
    Utilisateur utilisateur = utilisateurRepository.findById(utilisateurId).orElse(null);

    if (produit == null || utilisateur == null) {
        return new ResponseEntity<>("Produit or Utilisateur not found", HttpStatus.BAD_REQUEST);
    }

    Commentaire commentaire = new Commentaire();
    commentaire.setProduit(produit);
    commentaire.setUtilisateur(utilisateur);
    commentaire.setTexte(commentaireDTO.getTexte());
    commentaire.setDate_cmnt(LocalDate.now());

    commentaireRepository.save(commentaire);
    return new ResponseEntity<>("Commentaire added successfully", HttpStatus.OK);
}
}
