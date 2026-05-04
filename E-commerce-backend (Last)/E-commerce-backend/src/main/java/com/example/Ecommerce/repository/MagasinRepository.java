package com.example.Ecommerce.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Ecommerce.model.Magasin;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.Ecommerce.model.Utilisateur;



public interface MagasinRepository extends JpaRepository<Magasin,Long>  {
	@Query("SELECT m " +
	           "FROM Magasin m " +
	           "JOIN m.employeMagasins e " +
	           "JOIN e.utilisateur u " +
	           "WHERE u.id = :userId")
	    Magasin findMyMagasin(@Param("userId") Long userId);
	
	@Query("SELECT m " +
		       "FROM Magasin m " +
		       "JOIN m.employeMagasins e " +
		       "JOIN e.utilisateur u")
		List<Magasin> findAllMagasins();
	
	@Query("SELECT DISTINCT m, u " +
		       "FROM Magasin m " +
		       "JOIN m.employeMagasins e " +
		       "JOIN e.utilisateur u")
		List<Object[]> findAllMagasinsWithUsers();
		// 
		@Query("SELECT u " +
			       "FROM Magasin m " +
			       "JOIN m.employeMagasins e " +
			       "JOIN e.utilisateur u " +
			       "WHERE m.idMag = :magasinId")
			List<Utilisateur> findUtilisateursByMagasin(@Param("magasinId") Long magasinId);

	
}