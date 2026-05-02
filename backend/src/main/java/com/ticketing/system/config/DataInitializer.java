package com.ticketing.system.config;

import com.ticketing.system.entity.*;
import com.ticketing.system.repository.CommentRepository;
import com.ticketing.system.repository.TicketRepository;
import com.ticketing.system.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    private final UserRepository userRepository;
    private final TicketRepository ticketRepository;
    private final CommentRepository commentRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setName("Admin User");
            admin.setEmail("admin@example.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);

            User agent = new User();
            agent.setName("Agent User");
            agent.setEmail("agent@example.com");
            agent.setPassword(passwordEncoder.encode("agent123"));
            agent.setRole(Role.AGENT);
            userRepository.save(agent);

            User user = new User();
            user.setName("Regular User");
            user.setEmail("user@example.com");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setRole(Role.USER);
            userRepository.save(user);

            Ticket ticket1 = new Ticket();
            ticket1.setSubject("Cannot login to account");
            ticket1.setDescription("I'm getting an error when trying to login to my account.");
            ticket1.setStatus(Status.OPEN);
            ticket1.setCreatedBy(user);
            ticketRepository.save(ticket1);

            Ticket ticket2 = new Ticket();
            ticket2.setSubject("Payment issue");
            ticket2.setDescription("My payment was processed but I didn't get confirmation.");
            ticket2.setStatus(Status.IN_PROGRESS);
            ticket2.setCreatedBy(user);
            ticket2.setAssignedTo(agent);
            ticketRepository.save(ticket2);
        }
    }
}