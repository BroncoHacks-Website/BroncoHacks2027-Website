package org.broncohacks.portal;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.security.crypto.password.PasswordEncoder;

@Component
public class TestData implements CommandLineRunner {
    private final PasswordEncoder passwordEncoder;

    public TestData(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }
    @Override
    public void run(String... args) {
        User testUser = new User(
                "testUser",
                passwordEncoder.encode("abc"),
                "test@gmail.com"
        );

        BroncoHacksPortalApplication.databaseUsers.add(testUser);
    }
}
