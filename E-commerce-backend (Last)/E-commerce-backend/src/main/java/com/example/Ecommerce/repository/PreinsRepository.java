package com.example.Ecommerce.repository;



import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;
import com.example.Ecommerce.model.Panier;



import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.Ecommerce.model.Preins;
import com.example.Ecommerce.model.Utilisateur;
    


    
    @Repository
    public interface PreinsRepository extends JpaRepository<Preins , Long>{
        
    
    }









    

