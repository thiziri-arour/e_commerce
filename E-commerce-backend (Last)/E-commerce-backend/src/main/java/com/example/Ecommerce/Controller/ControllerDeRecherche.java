package com.example.Ecommerce.Controller;

import java.util.List;
import java.text.DecimalFormat;
import java.time.LocalDate;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.Ecommerce.model.Categorie;
import com.example.Ecommerce.model.Commentaire;
import com.example.Ecommerce.model.Evaluation;
import com.example.Ecommerce.model.Produit;
import com.example.Ecommerce.model.SousCategorie;
import com.example.Ecommerce.repository.CommentaireRepository;
import com.example.Ecommerce.repository.EvaluationRepository;
import com.example.Ecommerce.repository.ProductRepository;
import com.example.Ecommerce.repository.SousCategorieRepository;
@RestController
@CrossOrigin("http://localhost:3000") 
public class ControllerDeRecherche {
	
	@Autowired
	private ProductRepository productRepository;
	@Autowired
	private EvaluationRepository evaluationRepository;
	@Autowired
	private CommentaireRepository commentaireRepository;
	@Autowired
	private SousCategorieRepository sousCategorieRepository;
	
	@GetMapping("/produits/search/{keyword}")
	public List<Object[]> searchProduitsByName(@PathVariable("keyword") String keyword) {
	    return productRepository.searchProduitsByName(keyword);
	}
	@PostMapping("/evaluer")
	  public Evaluation createEvaluation(@RequestBody Evaluation evaluation) {
	      return evaluationRepository.save(evaluation);
	  }

	@GetMapping("/evaluation")
    List<Evaluation>getAllEvaluation(){
    	return evaluationRepository.findAll();
    }
	/*****/
//	@GetMapping("/evaluation/{id_prod}")
//    List<Evaluation>getAllEvaluationByProduit(){
//    	return evaluationRepository.findAll();
//    }
	/******/
	@GetMapping("/evaluation/{id_prod}")
	List<Evaluation> getAllEvaluationByProduit(@PathVariable("id_prod") Long idProd) {
	    return evaluationRepository.findAllByProduitId(idProd);
	}



	
	
	// Other import statements and class declaration...

	@PutMapping("/moyEval/{id_prod}")
	Optional<Object> updateNoteEval(@PathVariable Long id_prod) {
	    List<Evaluation> evaluations = evaluationRepository.findAllByProduitId(id_prod);

	    int totalNote = 0;
	    int count = evaluations.size();

	    for (Evaluation evaluation : evaluations) {
	        totalNote += evaluation.getNote();
	    }

	    final double moyEval;
	    if (count > 0) {
	        moyEval = (double) totalNote / count;
	    } else {
	        moyEval = 0.0;
	    }

	    double roundedMoyEval = Math.round(moyEval * 100.0) / 100.0;

	    return productRepository.findById(id_prod).map(produit -> {
	        produit.setNote_evals(roundedMoyEval);
	        return productRepository.save(produit);
	    });
	}
//commantaire 
	@PostMapping("/commenter")
	  public Commentaire createCommentaire(@RequestBody Commentaire commentaire) {
		  commentaire.setDate_cmnt(LocalDate.now());
	      return commentaireRepository.save(commentaire);
	  }

	@GetMapping("/commenter")
    List<Commentaire>getAllCommentaire(){
    	return commentaireRepository.findAll();
    }
	
	@GetMapping("/commenter/{id_prod}")
	List<Commentaire> getAllCommentaireByProduit(@PathVariable("id_prod") Long id_prod) {
	    return commentaireRepository.findAllByProduitId(id_prod);
	}
	
	
	//chercher
	@GetMapping("/listSousCaregorie")
	List<SousCategorie>getAllSousCategorie(){
    	return sousCategorieRepository.findAll();
    }
	
	@GetMapping("/listMarque")
    public List<String> getAllMarque() {
        return productRepository.findAllMarks();
    }
	
	@GetMapping("/listTaille")
    public List<String> getAllTaille() {
        return productRepository.findAllSizes();
    }


	
}
