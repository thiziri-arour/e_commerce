package com.example.Ecommerce.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.Ecommerce.model.Evaluation;
import com.example.Ecommerce.model.Produit;


public interface EvaluationRepository extends JpaRepository<Evaluation,Long>  {
	@Query("SELECT e FROM Evaluation e WHERE e.produit.id_prod = :produitId")
    List<Evaluation> findAllByProduitId(@Param("produitId") Long produitId);
  


}
