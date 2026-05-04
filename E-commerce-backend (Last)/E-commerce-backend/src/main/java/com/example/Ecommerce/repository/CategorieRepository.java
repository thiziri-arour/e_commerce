package com.example.Ecommerce.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Ecommerce.model.Categorie;


public interface CategorieRepository extends JpaRepository<Categorie,Long>  {

	
}
