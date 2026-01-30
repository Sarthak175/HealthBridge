package com.healthbridge;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class HealthbridgeBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(HealthbridgeBackendApplication.class, args);
        System.out.println("🚀 HealthBridge Backend Started Successfully on http://localhost:8080");
        System.out.println("✅ MySQL Database: healthbridge...................");
    }
}
