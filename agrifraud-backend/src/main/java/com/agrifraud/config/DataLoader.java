package com.agrifraud.config;

import com.agrifraud.entity.User;
import com.agrifraud.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private UserService userService;

    @Override
    public void run(String... args) throws Exception {
        // Create test user if not exists
        if (!userService.existsByUsername("testuser")) {
            User testUser = new User("testuser", "test@agrifraud.com", "password123");
            userService.save(testUser);
            System.out.println("Test user created: testuser / password123");
        }

        if (!userService.existsByUsername("admin")) {
            User adminUser = new User("admin", "admin@agrifraud.com", "admin123");
            adminUser.setRole("ADMIN");
            userService.save(adminUser);
            System.out.println("Admin user created: admin / admin123");
        }
    }
}
