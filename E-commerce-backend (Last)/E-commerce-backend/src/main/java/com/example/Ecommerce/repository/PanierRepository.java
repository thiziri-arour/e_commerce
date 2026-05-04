package com.example.Ecommerce.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.Ecommerce.model.Panier;
import com.example.Ecommerce.model.Utilisateur;

@Repository
public interface PanierRepository extends JpaRepository<Panier,Long> {
	
		Panier findByClient(Utilisateur client);
		
	    @Query("SELECT a FROM Panier a WHERE a.id_panier = ?1")
	    Panier findById_panier(Long id_panier);
}
