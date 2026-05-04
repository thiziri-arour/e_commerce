package com.example.Ecommerce.repository;

import java.util.List;
import java.util.Map;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import jakarta.persistence.Id;
import com.example.Ecommerce.model.Commande;
import com.example.Ecommerce.model.Utilisateur;

@Repository
public interface CommandeRepository extends JpaRepository<Commande,Long> {

	List<Commande> findByClient(Utilisateur client);
	
    @Query("SELECT a FROM Commande a WHERE a.id_cmd = ?1")
	Commande findById_cmd(Long id_cmd);
    
    
   }

