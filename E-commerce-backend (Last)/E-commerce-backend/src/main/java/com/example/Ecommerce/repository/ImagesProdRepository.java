package com.example.Ecommerce.repository;

	import java.util.List;
	import org.springframework.data.jpa.repository.JpaRepository;
	import org.springframework.data.jpa.repository.Query;
	import org.springframework.stereotype.Repository;

import com.example.Ecommerce.model.ImagesProd;

import jakarta.persistence.Id;

	
	@Repository
	public interface ImagesProdRepository extends JpaRepository<ImagesProd,Long>  {

		
	}

