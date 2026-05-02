import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://localhost:8080/api';

const Dashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newSubject, setNewSubject] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    const res = await fetch(`${API_BASE}/tickets`, { credentials: 'include' });
    if (res.ok) setTickets(await res.json());
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_BASE}/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ subject: newSubject, description: newDescription }),
    });
    if (res.ok) {
      setShowCreateModal(false);
      setNewSubject('');
      setNewDescription('');
      fetchTickets();
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div>
      <nav className="nav">
        <div className="nav-content">
        <div>
          <h2>Ticketing System</h2>
          <p style={{ fontSize: '14px', color: '#64748b' }}>
            {user?.name} ({user?.role})
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {user?.role === 'ADMIN' && (
            <Link to="/admin" className="btn btn-secondary">Admin</Link>
          )}
          <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
        </div>
        </div>
      </nav>

      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h1>Tickets</h1>
          {user?.role === 'USER' && (
            <button onClick={() => setShowCreateModal(true)} className="btn btn-primary">Create Ticket</button>
          )}
        </div>

        <div className="ticket-list">
          {tickets.length === 0 ? (
            <div className="card">
              <p style={{ textAlign: 'center', color: '#64748b' }}>No tickets found</p>
            </div>
          ) : (
            tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="ticket-item"
                onClick={() => navigate(`/tickets/${ticket.id}`)}
              >
                <div className="ticket-header">
                  <div>
                    <div className="ticket-subject">{ticket.subject}</div>
                    <div style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
                      Created: {new Date(ticket.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <span className={`status-badge status-${ticket.status}`}>{ticket.status}</span>
                </div>
                {ticket.description && (
                  <p style={{ color: '#64748b', fontSize: '14px' }}>{ticket.description}</p>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {showCreateModal && (
        <div style={{ position: 'fixed', top: '0', left: '0', right: '0', bottom: '0', background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: '1000' }}>
          <div className="card" style={{ width: '500px', maxWidth: '90%' }}>
            <h2 style={{ marginBottom: '20px' }}>Create New Ticket</h2>
            <form onSubmit={handleCreateTicket}>
              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  required
                  placeholder="Ticket subject"
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  rows="4"
                  placeholder="Describe your issue"
                />
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setShowCreateModal(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
