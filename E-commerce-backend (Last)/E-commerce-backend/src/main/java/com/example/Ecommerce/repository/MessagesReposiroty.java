package com.example.Ecommerce.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.example.Ecommerce.model.Magasin;
import com.example.Ecommerce.model.MagasinDTO;
import com.example.Ecommerce.model.Messages;
import com.example.Ecommerce.model.Utilisateur;
import com.example.Ecommerce.model.UtilisateurDTO;


public interface MessagesReposiroty extends JpaRepository<Messages,Long> {
	@Query("SELECT m FROM Messages m WHERE m.type = 'PourAdmin' OR m.type = 'ReponseAdmin'")
	List<Messages> findByTypePourAdminOrReponseAdmin();

	
	@Query("SELECT m " +
		       "FROM Messages m " +
		       "WHERE m.id_emetteur =:id_emetteur")
	List<Messages>findByMyMessages(@Param("id_emetteur") Utilisateur id_emetteur);
	
	@Query("SELECT m " +
		       "FROM Messages m " +
		       "WHERE m.id_emetteur = :id_emetteur " +
		       "OR m.id_recepteur = :id_recepteur")
		List<Messages> findByMyMessagesAndReponse(
		    @Param("id_emetteur") Utilisateur id_emetteur,
		    @Param("id_recepteur") Long id_recepteur
		);
		@Query("SELECT m FROM Messages m WHERE (m.id_emetteur = :emetteur AND m.id_recepteur = :recepteur) OR (m.id_emetteur = :recepteur AND m.id_recepteur = :emetteur)")
		List<Messages> findByEmetteurAndRecepteur(@Param("emetteur") Utilisateur emetteur, @Param("recepteur") Utilisateur recepteur);

		@Query("SELECT m FROM Messages m WHERE m.id_emetteur.id = :userId AND m.id_recepteur.idMag = :magasinId")
		List<Messages> findMessagesBetween(@Param("userId") Long userId, @Param("magasinId") Long magasinId);
	

	
// @Query("SELECT m.id_recepteur.nomMag FROM Messages m WHERE m.id_emetteur.id = :userId GROUP BY m.id_recepteur.nomMag")
// List<String> findMagasinsWithMessagesForUser(@Param("userId") Long userId);

@Query("SELECT new com.example.Ecommerce.model.MagasinDTO(m.id_recepteur.idMag, m.id_recepteur.nomMag) " +
       "FROM Messages m " +
       "WHERE m.id_emetteur.id = :userId " +
       "GROUP BY m.id_recepteur.idMag, m.id_recepteur.nomMag")
List<MagasinDTO> findMagasinsWithMessagesForUser(@Param("userId") Long userId);


@Query("SELECT m.id_emetteur FROM Messages m WHERE m.id_recepteur.idMag = :magasinId GROUP BY m.id_emetteur")
List<Utilisateur> findUsersWhoSentMessagesToMagasin(@Param("magasinId") Long magasinId);
		


@Query("SELECT m FROM Messages m WHERE m.id_recepteur.idMag = :magasinId AND m.id_emetteur.id = :userId")
List<Messages> findByIdRecepteurIdMagAndIdEmetteurId(@Param("magasinId") Long magasinId, @Param("userId") Long userId);

@Query("SELECT m FROM Messages m WHERE (m.id_emetteur = :emetteur AND m.id_recepteur = :recepteur) OR (m.id_emetteur = :recepteur AND m.id_recepteur = :emetteur)")
List<Messages> findByIdEmetteurAndIdRecepteur(@Param("emetteur") Utilisateur emetteur, @Param("recepteur") Magasin recepteur);
































}
