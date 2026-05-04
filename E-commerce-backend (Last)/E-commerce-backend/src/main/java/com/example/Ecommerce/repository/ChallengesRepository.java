

package com.example.Ecommerce.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.Ecommerce.model.challenges;

public interface ChallengesRepository extends JpaRepository<challenges, Long> {
}
