
package com.example.Ecommerce.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.Ecommerce.model.ListeFavoris;
import com.example.Ecommerce.model.Panier;
import com.example.Ecommerce.model.Produit;
import com.example.Ecommerce.model.Utilisateur;

@Repository
public interface FavorisRepository extends JpaRepository<ListeFavoris,Long> {

	
    @Query("SELECT  fv.produit, p.imagesProd FROM ListeFavoris fv JOIN fv.produit p WHERE fv.client = :client")
	List<Object[]> findAllByClient(Utilisateur client);
	
	@Query("SELECT  fv FROM ListeFavoris fv WHERE fv.client = :client AND fv.produit = :produit")
	ListeFavoris findByClientAndProduit(Utilisateur client, Produit produit);
    


		
}
