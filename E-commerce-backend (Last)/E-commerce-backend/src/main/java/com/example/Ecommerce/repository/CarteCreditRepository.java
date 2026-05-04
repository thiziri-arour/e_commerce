package com.example.Ecommerce.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import jakarta.persistence.Id;
import com.example.Ecommerce.model.CarteCredit;

@Repository
public interface CarteCreditRepository extends JpaRepository<CarteCredit,Long> {

    @Query("SELECT cc FROM CarteCredit cc WHERE cc.num_carte = ?1")
    CarteCredit findByNum_carte(Long num_carte);;
}
