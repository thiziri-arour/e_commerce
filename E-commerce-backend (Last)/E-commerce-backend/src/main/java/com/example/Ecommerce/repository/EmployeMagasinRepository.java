package com.example.Ecommerce.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import com.example.Ecommerce.model.EmployeMagasin;
import com.example.Ecommerce.model.Magasin;
import com.example.Ecommerce.model.Utilisateur;

public interface EmployeMagasinRepository extends JpaRepository<EmployeMagasin,Long> {
	
	EmployeMagasin findByUtilisateur(Utilisateur utilisateur);
	
    EmployeMagasin save(EmployeMagasin employeMagasin);
    
    default EmployeMagasin save(Magasin magasin, Utilisateur utilisateur) {
        EmployeMagasin employeMagasin = new EmployeMagasin();
        employeMagasin.setMagasin(magasin);
        employeMagasin.setUtilisateur(utilisateur);
        return save(employeMagasin);
    }
}
