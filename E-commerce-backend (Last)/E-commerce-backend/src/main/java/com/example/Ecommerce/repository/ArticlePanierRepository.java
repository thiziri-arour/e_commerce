package com.example.Ecommerce.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.Ecommerce.model.ArticlePanier;
import com.example.Ecommerce.model.Magasin;
import com.example.Ecommerce.model.Panier;
import com.example.Ecommerce.model.Produit;

public interface ArticlePanierRepository extends JpaRepository<ArticlePanier,Long>{
	
//	ArticlePanier findByPanierAndfindByProduit(Panier panier, Produit produit);

	@Query("SELECT article " +
	           "FROM ArticlePanier article " +
	           "WHERE article.panier = :cart AND article.produit = :product")
	    ArticlePanier findByPanierAndfindByProduit(@Param("cart") Panier cart,@Param("product") Produit product);
	
	@Query("SELECT p, i FROM Produit p JOIN p.imagesProd i")
	List<Object[]> findAllProducts();
	
	@Query("SELECT  ap.produit, p.imagesProd, ap.quantite, ap.size FROM ArticlePanier ap JOIN ap.produit p WHERE ap.panier = :panier")
	List<Object[]> findByPanier(Panier panier);
	
	List<ArticlePanier> findArticleByPanier(Panier panier);
	
      

}
