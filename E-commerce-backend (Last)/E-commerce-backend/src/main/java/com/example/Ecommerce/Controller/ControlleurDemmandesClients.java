package com.example.Ecommerce.Controller;

import java.util.List;

import java.io.IOException;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.Set;
import java.util.HashSet;
import java.util.List;
import java.util.ArrayList;
import java.util.TreeSet;
import java.util.Comparator;
import java.util.Date;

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
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.Ecommerce.exeption.ProductNotFound;
import com.example.Ecommerce.model.ArticlePanier;
import com.example.Ecommerce.model.CarteCredit;
import com.example.Ecommerce.model.Categorie;
import com.example.Ecommerce.model.ImagesProd;
import com.example.Ecommerce.model.Magasin;
import com.example.Ecommerce.model.Panier;
import com.example.Ecommerce.model.Produit;
import com.example.Ecommerce.model.Commande;
import com.example.Ecommerce.model.ArticleCommande;
import com.example.Ecommerce.model.SousCategorie;
import com.example.Ecommerce.model.Utilisateur;
import com.example.Ecommerce.repository.ArticleCommandeRepository;
import com.example.Ecommerce.repository.ArticlePanierRepository;
import com.example.Ecommerce.repository.CarteCreditRepository;
import com.example.Ecommerce.repository.CategorieRepository;
import com.example.Ecommerce.repository.CommandeRepository;
import com.example.Ecommerce.repository.EmployeMagasinRepository;
import com.example.Ecommerce.repository.ImagesProdRepository;
import com.example.Ecommerce.repository.PanierRepository;
import com.example.Ecommerce.repository.ProductRepository;
import com.example.Ecommerce.repository.UtilisateurRepository;
import com.example.Ecommerce.service.ProductServices;
import com.example.Ecommerce.service.RegistrationService;


@RestController
@CrossOrigin("http://localhost:3000") 
public class ControlleurDemmandesClients {
	
	
	
	
	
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
    
    @Autowired
    private EmployeMagasinRepository employeMagasinRepository;

    @Autowired
    private CommandeRepository commandeRepository;
    
    @Autowired
    private ArticleCommandeRepository articleCommandeRepository;
	
	
	  

@GetMapping("/Commandes/{Id}")
List<Commande> MesCommandes(@PathVariable("Id") Long Id) {
    Magasin magasin = (employeMagasinRepository.findByUtilisateur(utilisateurRepository.findByUtilisateurId(Id))).getMagasin();
    List<Produit> produits = productRepository.findByMagasinid(magasin.getIdMag());
    List<ArticleCommande> Lesarticles = articleCommandeRepository.findByProduitIn(produits);
    Set<Commande> commandesUniques = new HashSet<>();
    for (ArticleCommande articleCommande : Lesarticles) {
        commandesUniques.add(articleCommande.getCommande());
    }
    List<Commande> orderedCommandes = new ArrayList<>(commandesUniques);
    orderedCommandes.sort(Comparator.comparing(Commande::getDate_cmd).reversed());
    return orderedCommandes;
}



	  
	  @GetMapping("/ArticlesCommande/{Idcmd}/{Id}")
	  List<Object> MesArticlesCommande(@PathVariable("Idcmd") Long Idcmd,@PathVariable("Id") Long Id ) {
	Magasin mag = (employeMagasinRepository.findByUtilisateur (utilisateurRepository.findByUtilisateurId(Id))).getMagasin();
	  return articleCommandeRepository.findByCommandeWithMag(commandeRepository.findById_cmd(Idcmd),mag);
	  }
	  


	  
	  
	  @PostMapping("/saveCommandData/{Idcmd}/{Id}/{dateLivraisonEstimee}")
	  void saveCommandData(
			  @PathVariable("Idcmd") Long Idcmd,@PathVariable("Id") Long Id, @PathVariable("dateLivraisonEstimee") Date dateLivraisonEstimee 
	  ) {
	    Magasin mag = employeMagasinRepository.findByUtilisateur(utilisateurRepository.findByUtilisateurId(Id)).getMagasin();
	    List<ArticleCommande> articles = articleCommandeRepository.findByCommande(commandeRepository.findById_cmd(Idcmd), mag);
	    
	    for (ArticleCommande article : articles) {
	      article.setEtat("traité");
	      article.setDate_livraison_estimee(dateLivraisonEstimee);
	      articleCommandeRepository.save(article);
	    }
	  }







	  
	  
}
