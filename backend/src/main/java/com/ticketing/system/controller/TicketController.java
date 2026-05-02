package com.ticketing.system.controller;

import com.ticketing.system.dto.AssignTicketRequest;
import com.ticketing.system.dto.CommentRequest;
import com.ticketing.system.dto.TicketRequest;
import com.ticketing.system.dto.UpdateStatusRequest;
import com.ticketing.system.entity.Comment;
import com.ticketing.system.entity.Ticket;
import com.ticketing.system.entity.User;
import com.ticketing.system.repository.UserRepository;
import com.ticketing.system.service.CommentService;
import com.ticketing.system.service.TicketService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class TicketController {
    private final TicketService ticketService;
    private final CommentService commentService;
    private final UserRepository userRepository;

    private User getCurrentUser(Authentication authentication) {
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @PostMapping
    public ResponseEntity<Ticket> createTicket(@Valid @RequestBody TicketRequest request, Authentication authentication) {
        User user = getCurrentUser(authentication);
        return ResponseEntity.ok(ticketService.createTicket(request, user));
    }

    @GetMapping
    public ResponseEntity<List<Ticket>> getAllTickets(Authentication authentication) {
        User user = getCurrentUser(authentication);
        return switch (user.getRole()) {
            case ADMIN -> ResponseEntity.ok(ticketService.getAllTickets());
            case AGENT -> ResponseEntity.ok(ticketService.getTicketsByAgent(user));
            case USER -> ResponseEntity.ok(ticketService.getTicketsByUser(user));
        };
    }

    @GetMapping("/my")
    public ResponseEntity<List<Ticket>> getMyTickets(Authentication authentication) {
        User user = getCurrentUser(authentication);
        return ResponseEntity.ok(ticketService.getTicketsByUser(user));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Ticket> getTicketById(@PathVariable Long id) {
        return ticketService.getTicketById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{id}/comments")
    public ResponseEntity<Comment> addComment(@PathVariable Long id, @Valid @RequestBody CommentRequest request, Authentication authentication) {
        User user = getCurrentUser(authentication);
        return ResponseEntity.ok(commentService.addComment(id, request, user));
    }

    @GetMapping("/{id}/comments")
    public ResponseEntity<List<Comment>> getCommentsByTicket(@PathVariable Long id) {
        return ResponseEntity.ok(commentService.getCommentsByTicket(id));
    }

    @PutMapping("/{id}/assign")
    public ResponseEntity<Ticket> assignTicket(@PathVariable Long id, @RequestBody AssignTicketRequest request) {
        User agent = userRepository.findById(request.getAgentId())
                .orElseThrow(() -> new RuntimeException("Agent not found"));
        return ResponseEntity.ok(ticketService.assignTicket(id, agent));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Ticket> updateStatus(@PathVariable Long id, @RequestBody UpdateStatusRequest request) {
        return ResponseEntity.ok(ticketService.updateStatus(id, request.getStatus()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTicket(@PathVariable Long id) {
        ticketService.deleteTicket(id);
        return ResponseEntity.ok().build();
    }
}