package com.ticketing.system.repository;

import com.ticketing.system.entity.Status;
import com.ticketing.system.entity.Ticket;
import com.ticketing.system.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, Long> {
    List<Ticket> findByCreatedBy(User createdBy);
    List<Ticket> findByAssignedTo(User assignedTo);
    List<Ticket> findByStatus(Status status);
    List<Ticket> findByCreatedByAndStatus(User createdBy, Status status);
    List<Ticket> findByAssignedToAndStatus(User assignedTo, Status status);
}