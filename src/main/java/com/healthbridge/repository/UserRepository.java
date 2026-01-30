package com.healthbridge.repository;

import com.healthbridge.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    List<User> findByRole(String role);
    List<User> findByRoleAndSpecializationIgnoreCase(String role, String specialization);
}
