package com.ticketing.system.service;

import com.ticketing.system.dto.CommentRequest;
import com.ticketing.system.entity.Comment;
import com.ticketing.system.entity.Ticket;
import com.ticketing.system.entity.User;
import com.ticketing.system.repository.CommentRepository;
import com.ticketing.system.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CommentService {
    private final CommentRepository commentRepository;
    private final TicketRepository ticketRepository;

    public Comment addComment(Long ticketId, CommentRequest request, User user) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        Comment comment = new Comment();
        comment.setMessage(request.getMessage());
        comment.setTicket(ticket);
        comment.setUser(user);
        return commentRepository.save(comment);
    }

    public List<Comment> getCommentsByTicket(Long ticketId) {
        return commentRepository.findByTicketId(ticketId);
    }

    public void deleteComment(Long id) {
        commentRepository.deleteById(id);
    }
}