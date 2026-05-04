package com.example.Ecommerce.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.Ecommerce.model.Commentaire;
import com.example.Ecommerce.model.Evaluation;

@Repository
public interface CommentaireRepository extends JpaRepository<Commentaire,Long>{

	@Query("SELECT e FROM Commentaire e WHERE e.produit.id_prod = :produitId")
    List<Commentaire> findAllByProduitId(@Param("produitId") Long produitId);
	
	
	
}


