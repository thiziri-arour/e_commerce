package com.example.Ecommerce.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.example.Ecommerce.model.Produit;
import com.stripe.model.Product;
import com.example.Ecommerce.model.ImagesProd;

import java.util.List;
import java.util.Map;

@Repository
public interface ProductRepository extends JpaRepository<Produit, Long> {
	@Query("SELECT p, i FROM Produit p JOIN p.imagesProd i WHERE p.magasin.idMag = :magasin")
	List<Produit> findByMagasinid(@Param("magasin") Long magasin);

	@Query("SELECT p, i FROM Produit p JOIN p.imagesProd i WHERE p.magasin.idMag = :magasin")
	List<Object[]> findByMagasinId(@Param("magasin") Long magasin);
	
	@Query("SELECT p, i FROM Produit p JOIN p.imagesProd i")
	List<Object[]> findAllProducts();

	@Query("SELECT p, i FROM Produit p JOIN p.imagesProd i WHERE p.id_prod = :id_prod")
    List<Object[]> findProduitWithImagesById(@Param("id_prod") Long id_prod);
    
    @Query("SELECT a FROM Produit a WHERE a.id_prod = ?1")
    Produit findById_prod(Long id_prod);

    @Query("SELECT p, i FROM Produit p JOIN p.imagesProd i WHERE p.nom_prod LIKE %:keyword% OR p.motCle LIKE %:keyword% OR p.marque LIKE %:keyword%")
    List<Object[]> searchProduitsByName(@Param("keyword") String keyword);
    
    @Query("SELECT DISTINCT p.marque FROM Produit p")
    List<String> findAllMarks();
    
    @Query("SELECT DISTINCT p.size FROM Produit p")
    List<String> findAllSizes();

    //statistique
    
    @Query("SELECT count(id_prod) AS id FROM Produit ") 
    Long NemberProduit();

   




}
