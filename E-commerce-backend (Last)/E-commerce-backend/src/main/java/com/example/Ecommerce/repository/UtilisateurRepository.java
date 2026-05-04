package com.example.Ecommerce.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.example.Ecommerce.model.Utilisateur;

import jakarta.transaction.Transactional;
import java.util.List;
import java.util.Map;
import com.example.Ecommerce.service.EmailServices;

@Repository
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> {
    List<Utilisateur> findAllByRole(String role);
    @Query("SELECT a FROM Utilisateur a WHERE a.id = ?1")
    Utilisateur findByIduser(Long id);
    
    @Query("SELECT a FROM Utilisateur a WHERE a.nom_utilisateur = ?1")
    Utilisateur findByNom_utilisateur(String nom_utilisateur);
    
    @Query("SELECT a FROM Utilisateur a WHERE a.email = ?1")
    Utilisateur findByEmail(String email);

    @Query("SELECT a FROM Utilisateur a WHERE a.id = ?1")
    Utilisateur findByUtilisateurId(Long id);

    @Query("SELECT a FROM Utilisateur a WHERE a.role = ?1")
    Utilisateur findByRole(String role);
    
    @Query("SELECT a FROM Utilisateur a WHERE a.nom = ?1")
    Utilisateur findByNom(String nom);
    
    @Query("SELECT a FROM Utilisateur a WHERE a.prenom = ?1")
    Utilisateur findByPrenom(String prenom);
    
    @Query("SELECT a FROM Utilisateur a WHERE a.numtel = ?1")
    Utilisateur findBNumtel(String numtel);
    
    @Query("SELECT a FROM Utilisateur a WHERE a.adress = ?1")
    Utilisateur findByAdress(String adress);
    
    @Query("SELECT a FROM Utilisateur a WHERE a.sexe = ?1")
    Utilisateur findBySexe(String sexe);
    
    @Query("SELECT a FROM Utilisateur a WHERE a.ville = ?1")
    Utilisateur findByVille(String ville);
    
    @Query("SELECT a FROM Utilisateur a WHERE a.date_naissance = ?1")
    Utilisateur findByDate_naissance(String date_naissance);

    @Query("SELECT DISTINCT a " +
            "FROM Utilisateur a " +
            "WHERE a.nom_utilisateur LIKE %?1% " +
            "OR a.nom LIKE %?1% " +
            "ORDER BY a.nom, a.nom_utilisateur")
    
    List<Utilisateur> findUtilisateursByQuery(String query);

    @Transactional
    @Modifying
    @Query("UPDATE Utilisateur a SET a.enabled = TRUE WHERE a.email = ?1")
    void enableUtilisateur(String email);

    @Transactional
    @Modifying
    @Query("UPDATE Utilisateur a SET a.enabled = FALSE WHERE a.email = ?1")
    void disableUtilisateur(String email);

    @Transactional
    @Modifying
    @Query("UPDATE Utilisateur a SET a.mdp = ?1 WHERE a.id = ?2")
    void updateMdp(String mdp, int id);

    @Transactional
    @Modifying
    @Query("UPDATE Utilisateur a SET a.email = ?1 WHERE a.id = ?2")
    void updateEmail(String email, int id);
    
    @Transactional
    @Modifying
    @Query("UPDATE Utilisateur a SET a.nom_utilisateur = ?1 WHERE a.id = ?2")
    void updateNom_utilisateur(String nom_utilisateur, int id);


    @Transactional
    @Modifying
    @Query("UPDATE Utilisateur a SET a.nom = ?1 WHERE a.id = ?2")
    void updateNom(String nom, int id);
    
    @Transactional
    @Modifying
    @Query("UPDATE Utilisateur a SET a.prenom = ?1 WHERE a.id = ?2")
    void updatePrenom(String prenom, int id);
    
    @Transactional
    @Modifying
    @Query("UPDATE Utilisateur a SET a.numtel = ?1 WHERE a.id = ?2")
    void updateNumtel(String numtel, int id);
    
    @Transactional
    @Modifying
    @Query("UPDATE Utilisateur a SET a.role = ?1 WHERE a.id = ?2")
    void updateRole(String role, int id);
    
    @Transactional
    @Modifying
    @Query("UPDATE Utilisateur a SET a.date_naissance = ?1 WHERE a.id = ?2")
    void updateDate_naissance(String date_naissance, int id);

    @Transactional
    @Modifying
    @Query("UPDATE Utilisateur a SET a.ville = ?1 WHERE a.id = ?2")
    void updateVille(String ville, int id);
    
    
    @Transactional
    @Modifying
    @Query("UPDATE Utilisateur a SET a.adress = ?1 WHERE a.id = ?2")
    void updateAdress(String adress, int id);
    
    //magasin
    @Query("SELECT m " +
	           "FROM Magasin m " +
	           "JOIN m.employeMagasins e " +
	           "JOIN e.utilisateur u " +
	           "WHERE m.idMag = :magasinId")
    List<Utilisateur> findUtilisateursByMagasin(@Param("magasinId") Long magasinId);
//    @Transactional
//    @Modifying
//    @Query("UPDATE Utilisateur a SET a.bio = NULL WHERE a.id = ?1")
//    void deleteBio(int id);
    
    // statistique admin 
    
    @Query("SELECT COUNT(u.id) AS userCount FROM Utilisateur u")
    Long getNumberOfUsers();
        
    @Query("SELECT count(id) AS id FROM Utilisateur where etat='bloque'") 
    Long NemberUtilisateurBloque(); 
     
    @Query("SELECT count(id) AS  id FROM Utilisateur where role='proprietaireMagasin'") 
    Long ProprietaireMagasin(); 
    
    @Query("SELECT ville AS ville ,count(id) AS id FROM Utilisateur GROUP BY ville ") 
    List<Map<String, Object>> AllVille(); 
     
    @Query("SELECT DATE(date_inscription) AS date_inscription, COUNT(id) AS id FROM Utilisateur GROUP BY DATE(date_inscription)") 
    List<Map<String, Object>> Date_inscription(); 
    
        
    @Query("SELECT COUNT(m.id) AS count FROM Magasin m") 
    Long NemberMagasin();
    

















    // @Query("SELECT u FROM Utilisateur u WHERE u.role = ?1")
    // List<Utilisateur> findByRole1(String role);



















    
}
