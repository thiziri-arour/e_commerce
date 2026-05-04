package com.example.Ecommerce.Controller;

import java.util.List;
import java.util.Collections;
import java.util.Comparator;
import java.io.IOException;
import java.util.List;
import java.util.Optional;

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
import com.example.Ecommerce.model.ListeFavoris;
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
import com.example.Ecommerce.repository.FavorisRepository;
import com.example.Ecommerce.repository.ImagesProdRepository;
import com.example.Ecommerce.repository.PanierRepository;
import com.example.Ecommerce.repository.ProductRepository;
import com.example.Ecommerce.repository.UtilisateurRepository;
import com.example.Ecommerce.service.ProductServices;
import com.example.Ecommerce.service.RegistrationService;


@RestController
@CrossOrigin("http://localhost:3000") 
public class ControleurClient {
	
	
	
	
	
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
    private CarteCreditRepository carteCreditRepository;
    

    @Autowired
    private CommandeRepository commandeRepository;
    
    @Autowired
    private ArticleCommandeRepository articleCommandeRepository;
    
    @Autowired
    private FavorisRepository favorisRepository;

//	@GetMapping("/PanierUser/{userId}")
//  public Long getMyPanierId(@PathVariable("userId") Long userId) {
//      return panierRepository.findByClient(utilisateurRepository.findByUtilisateurId(userId)).getId_panier();
//  }
	
	@GetMapping("/PanierUser/{userId}")
  public Panier getMyPanier(@PathVariable("userId") Long userId) {
		Utilisateur user =utilisateurRepository.findByUtilisateurId(userId);
      return panierRepository.findByClient(user);
  }

	

  @PostMapping("/ArticlePanier")
  public ArticlePanier createArticlePanier(@RequestBody ArticlePanier articlePanier) {
      return articlePanierRepository.save(articlePanier);
  }
  
  @GetMapping("/CheckIfInCart/{cartId}/{productId}")
  public ArticlePanier getArticlePanier(@PathVariable("cartId") Long cartId, @PathVariable("productId") Long productId) {

    return articlePanierRepository.findByPanierAndfindByProduit(panierRepository.findById_panier(cartId), productRepository.findById_prod(productId));
  }
  

  
  @GetMapping("/MesArticles/{cartId}")
  List<Object[]> MesArticles(@PathVariable("cartId") Long cartId) {

    return articlePanierRepository.findByPanier(panierRepository.findById_panier(cartId));
  }
  
  
  @DeleteMapping("/SupprimerArticlePanier/{idPanier}/{idProduit}")
  public ResponseEntity<String> deleteArticlePanier(@PathVariable Long idPanier, @PathVariable Long idProduit) {
      try {
      	articlePanierRepository.delete(articlePanierRepository.findByPanierAndfindByProduit(panierRepository.findById_panier(idPanier), productRepository.findById_prod(idProduit)));
          return new ResponseEntity<>("Article deleted successfully", HttpStatus.OK);
      } catch (Exception e) {
          return new ResponseEntity<>("Failed to delete article from panier", HttpStatus.INTERNAL_SERVER_ERROR);
      }
  }
  
  @PutMapping("/ModifierQuantite/{idPanier}/{idProduit}/{qantite}")
  public ResponseEntity<String> ModifierQuantite(@PathVariable Long idPanier, @PathVariable Long idProduit, @PathVariable int qantite) {
      try {
      	 ArticlePanier article =articlePanierRepository.findByPanierAndfindByProduit(panierRepository.findById_panier(idPanier), productRepository.findById_prod(idProduit));
      	 article.setQuantite(qantite);
      	 articlePanierRepository.save(article);
          return new ResponseEntity<>("Quantity updated successfully", HttpStatus.OK);
      } catch (Exception e) {
          return new ResponseEntity<>("Failed to UPDATE quantity", HttpStatus.INTERNAL_SERVER_ERROR);
      }
  }
  
  
  @PutMapping("/ModifierTotale/{idPanier}/{total}")
  public ResponseEntity<String> ModifierTotale(@PathVariable Long idPanier, @PathVariable int total) {
      try {
      	 Panier panier = panierRepository.findById_panier(idPanier);
      	 panier.setPrix_total(total);
      	 panierRepository.save(panier);
          return new ResponseEntity<>("Total price updated successfully", HttpStatus.OK);
      } catch (Exception e) {
          return new ResponseEntity<>("Failed to UPDATE total price", HttpStatus.INTERNAL_SERVER_ERROR);
      }
  }
  
  
  
  @PostMapping("/validateCard/{userId}")
  public boolean validateCard(@PathVariable Long userId, @RequestParam("num_carte") Long numCarte) {
    CarteCredit carteCredit = carteCreditRepository.findByNum_carte(numCarte);
    if (carteCredit == null) {
      return false; // Card does not exist
    }
    
    Utilisateur utilisateur = utilisateurRepository.findById(userId).orElse(null);
    if (utilisateur == null) {
      return false; // User does not exist
    }

    int oldCredit = utilisateur.getCredit();
    int cardCredit = Integer.parseInt(carteCredit.getCredit());

    utilisateur.setCredit(oldCredit + cardCredit);
    utilisateurRepository.save(utilisateur);
    carteCreditRepository.delete(carteCredit);

    return true; // Credit updated successfully
  }

  
  
  
  @PostMapping("/commander/{userId}")
  public ResponseEntity<String> commander(
          @PathVariable Long userId,
          @RequestParam String adr_livraison,
          @RequestParam String meth_livraison,
          @RequestParam String meth_payement) {

      Utilisateur utilisateur = utilisateurRepository.findById(userId).orElse(null);

      if (utilisateur == null) {
          return ResponseEntity.badRequest().body("Utilisateur not found");
      }

      // Create a new Commande
      Commande commande = new Commande(utilisateur, meth_payement, meth_livraison, adr_livraison);

      // Assuming you have a method to save the command information in the database
      commande = commandeRepository.save(commande);

      if (commande == null) {
          return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Failed to save the commande");
      }

      // Get the panier of the utilisateur
      Panier panier = panierRepository.findByClient(utilisateur);

      commande.setTotal_cmd(panier.getPrix_total());
      commandeRepository.save(commande);
      
      // Get the list of ArticlePanier
      List<ArticlePanier> articlePaniers = articlePanierRepository.findArticleByPanier(panier);

      // Create ArticleCommande for each ArticlePanier
      for (ArticlePanier articlePanier : articlePaniers) {
          Produit produit = articlePanier.getProduit();
          int quantite = articlePanier.getQuantite();
          String size = articlePanier.getSize();

          // Create a new ArticleCommande
          ArticleCommande articleCommande = new ArticleCommande(null, commande, produit, quantite, size);

          // Assuming you have a method to save the articleCommande in the database
          articleCommandeRepository.save(articleCommande);
      }
      
      for (ArticlePanier articlePanier : articlePaniers) {
          
          articlePanierRepository.delete(articlePanier);
      }
      
      
      if(meth_payement.equals("par crédit rechargé")) {
        int oldCredit = utilisateur.getCredit();
        int totale = panier.getPrix_total();
      
        utilisateur.setCredit(oldCredit - totale);
        utilisateurRepository.save(utilisateur);}
      
      
      return ResponseEntity.ok("Commande valide.");
      
  }
  
  
  
  @GetMapping("/MesCommandes/{Id}")
  List<Commande> MesCommandes(@PathVariable("Id") Long Id) {
	    List<Commande> commandes = commandeRepository.findByClient(utilisateurRepository.findByUtilisateurId(Id));

	    // Sort the commandes list by date_cmd in descending order
	    Collections.sort(commandes, Comparator.comparing(Commande::getDate_cmd).reversed());

	    return commandes;
	}
  
  @GetMapping("/MesArticlesCommande/{Idcmd}")
  List<Object> MesArticlesCommande(@PathVariable("Idcmd") Long Idcmd) {
  return articleCommandeRepository.findByCommandeWithImgs(commandeRepository.findById_cmd(Idcmd));
  }
  
  
  @GetMapping("/GetCreditUser/{userId}")
  public int GetCreditUser(@PathVariable("userId") Long userId) {
  		return utilisateurRepository.findByUtilisateurId(userId).getCredit();}
  
	@GetMapping("/getTotalPricePanier/{userId}")
	  public int getTotalPanier(@PathVariable("userId") Long userId) {
			Utilisateur user =utilisateurRepository.findByUtilisateurId(userId);
	      return panierRepository.findByClient(user).getPrix_total();
	  }
	//*************************************************************/
	  @GetMapping("/ArticlesFavoris/{Id}")
	  List<Object[]> ArticlesFavoris(@PathVariable("Id") Long Id) {
		  return favorisRepository.findAllByClient(utilisateurRepository.findByUtilisateurId(Id));
	  }
	  
	  @PostMapping("/addtowishinglist/{Id}/{product}")
	  ListeFavoris addtowishinglist(@PathVariable("Id") Long Id, @PathVariable("product") Long product) {
		  Utilisateur user = utilisateurRepository.findByUtilisateurId(Id);
		  Produit prod= productRepository.findById_prod(product);
		  
		  ListeFavoris fav = new ListeFavoris(null, user, prod);
		  return favorisRepository.save(fav);
		  
	  }
	  
	  @DeleteMapping("/SupprimerArticlefav/{Id}/{idProduit}")
	  public ResponseEntity<String> SupprimerArticlefav(@PathVariable Long Id, @PathVariable Long idProduit) {
	      try {
	    	  
	    	  Utilisateur user = utilisateurRepository.findByUtilisateurId(Id);
			  Produit prod= productRepository.findById_prod(idProduit);
			  
			  ListeFavoris fav = favorisRepository.findByClientAndProduit(user,prod);
	    	  
	      	favorisRepository.delete(fav);
	          return new ResponseEntity<>("Article deleted successfully", HttpStatus.OK);
	      } catch (Exception e) {
	          return new ResponseEntity<>("Failed to delete article from panier", HttpStatus.INTERNAL_SERVER_ERROR);
	      }
	  }
	  
	  @GetMapping("/Article/{Id}/{idProduit}")
	  ListeFavoris Article(@PathVariable Long Id, @PathVariable Long idProduit) {
		  Utilisateur user = utilisateurRepository.findByUtilisateurId(Id);
		  Produit prod= productRepository.findById_prod(idProduit);
		  return favorisRepository.findByClientAndProduit(user,prod);
	  }
	  
	  
//	  @GetMapping("/CheckIfInCart/{cartId}/{productId}")
//	  public ArticlePanier getArticlePanier(@PathVariable("cartId") Long cartId, @PathVariable("productId") Long productId) {
//
//	    return articlePanierRepository.findByPanierAndfindByProduit(panierRepository.findById_panier(cartId), productRepository.findById_prod(productId));
//	  }
	//************************************************************/
}




