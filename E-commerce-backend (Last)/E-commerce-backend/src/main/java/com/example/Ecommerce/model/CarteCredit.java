package com.example.Ecommerce.model;

import java.io.Serializable;
import java.util.List;
import java.util.ArrayList;


import jakarta.persistence.*;


@Entity
@Table(name = "CarteCredit")
public class CarteCredit implements Serializable {
    
    
	@Id
    @Column(name = "num_carte", unique = true, nullable = false)
    private Long num_carte;
    
    @Column(name = "credit", unique = true, nullable = false)
    private String credit;

	public Long getNum_carte() {
		return num_carte;
	}

	public void setNum_carte(Long num_carte) {
		this.num_carte = num_carte;
	}

	public String getCredit() {
		return credit;
	}

	public void setCredit(String credit) {
		this.credit = credit;
	}
   
    
    
}
