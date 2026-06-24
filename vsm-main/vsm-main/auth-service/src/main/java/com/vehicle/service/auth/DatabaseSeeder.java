package com.vehicle.service.auth;

import com.vehicle.service.auth.entity.Role;
import com.vehicle.service.auth.entity.User;
import com.vehicle.service.auth.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DatabaseSeeder(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        // Pre-seed static admin if not already present
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User(
                "admin",
                passwordEncoder.encode("admin123"),
                "admin@vsm.com",
                Role.ADMIN
            );
            userRepository.save(admin);
            System.out.println(">>> Static administrator account seeded successfully (Username: admin, Password: admin123)");
        }
    }
}
