package com.example.Ecommerce.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import jakarta.persistence.Id;

import com.example.Ecommerce.model.ArticleCommande;
import com.example.Ecommerce.model.Commande;
import com.example.Ecommerce.model.Magasin;
import com.example.Ecommerce.model.Produit;

@Repository
public interface ArticleCommandeRepository extends JpaRepository<ArticleCommande,Long> {
	
	@Query("SELECT a, i.imageURL FROM ArticleCommande a JOIN FETCH a.produit p JOIN FETCH p.imagesProd i WHERE a.commande = ?1 AND i.type = 'principale'")
	List<Object> findByCommandeWithImgs(Commande commande);
	
	List<ArticleCommande> findByProduit(Produit produit);
	List<ArticleCommande> findByProduitIn(List<Produit> produits);

	
	@Query("SELECT a, i.imageURL FROM ArticleCommande a JOIN FETCH a.produit p JOIN FETCH p.imagesProd i WHERE a.commande = ?1 AND i.type = 'principale' AND p.magasin= ?2")
	List<Object> findByCommandeWithMag(Commande commande, Magasin magasin);
	
	
	@Query("SELECT a, i.imageURL FROM ArticleCommande a JOIN FETCH a.produit p JOIN FETCH p.imagesProd i WHERE a.commande = ?1 AND i.type = 'principale' AND p.magasin= ?2")
	List<ArticleCommande> findByCommande(Commande commande, Magasin magasin);

}