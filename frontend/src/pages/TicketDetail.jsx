import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://localhost:8080/api';

const TicketDetail = () => {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [agents, setAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTicket();
    fetchComments();
    if (user?.role === 'ADMIN') {
      fetchAgents();
    }
  }, [id, user]);

  const fetchTicket = async () => {
    const res = await fetch(`${API_BASE}/tickets/${id}`, { credentials: 'include' });
    if (res.ok) {
      const data = await res.json();
      setTicket(data);
    }
  };

  const fetchComments = async () => {
    const res = await fetch(`${API_BASE}/tickets/${id}/comments`, { credentials: 'include' });
    if (res.ok) {
      const data = await res.json();
      setComments(data);
    }
  };

  const fetchAgents = async () => {
    const res = await fetch(`${API_BASE}/admin/agents`, { credentials: 'include' });
    if (res.ok) {
      const data = await res.json();
      setAgents(data);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_BASE}/tickets/${id}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ message: newComment }),
    });
    if (res.ok) {
      setNewComment('');
      fetchComments();
    }
  };

  const handleAssignTicket = async () => {
    if (!selectedAgent) return;
    const res = await fetch(`${API_BASE}/tickets/${id}/assign`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ agentId: parseInt(selectedAgent) }),
    });
    if (res.ok) {
      fetchTicket();
    }
  };

  const handleUpdateStatus = async (status) => {
    const res = await fetch(`${API_BASE}/tickets/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      fetchTicket();
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!ticket) return <div className="container"><p>Loading...</p></div>;

  return (
    <div>
      <nav className="nav">
        <div className="nav-content">
          <div>
            <Link to="/" style={{ textDecoration: 'none', color: '#2563eb', fontWeight: '500' }}>← Back</Link>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            {user?.role === 'ADMIN' && <Link to="/admin" className="btn btn-secondary">Admin</Link>}
            <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="card">
          <div className="ticket-header">
            <div>
              <h1>{ticket.subject}</h1>
              <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
                Created: {new Date(ticket.createdAt).toLocaleString()}
              </p>
            </div>
            <span className={`status-badge status-${ticket.status}`}>{ticket.status}</span>
          </div>
          {ticket.description && <p style={{ margin: '20px 0', color: '#475569' }}>{ticket.description}</p>}

          {(user?.role === 'ADMIN' || user?.role === 'AGENT') && (
            <div style={{ marginTop: '24px', padding: '20px', background: '#f8fafc', borderRadius: '8px' }}>
              <h3 style={{ marginBottom: '16px' }}>Actions</h3>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
                {['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleUpdateStatus(status)}
                    className={`btn ${ticket.status === status ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {status.replace('_', ' ')}
                  </button>
                ))}
              </div>
              {user?.role === 'ADMIN' && (
                <div className="grid-2">
                  <div className="form-group">
                    <label>Assign to Agent</label>
                    <select value={selectedAgent} onChange={(e) => setSelectedAgent(e.target.value)}>
                      <option value="">Select agent</option>
                      {agents.map(agent => (
                        <option key={agent.id} value={agent.id}>{agent.name}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <button onClick={handleAssignTicket} className="btn btn-primary" style={{ width: '100%' }}>Assign</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '20px' }}>Comments ({comments.length})</h2>
          <form onSubmit={handleAddComment} style={{ marginBottom: '24px' }}>
            <div className="form-group">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                rows="3"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">Add Comment</button>
          </form>
          <div>
            {comments.length === 0 ? (
              <p style={{ color: '#64748b' }}>No comments yet</p>
            ) : (
              comments.map(comment => (
                <div key={comment.id} className="comment-item">
                  <div className="comment-meta">
                    <strong>{comment.user?.name || 'User'}</strong> • {new Date(comment.createdAt).toLocaleString()}
                  </div>
                  <p>{comment.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;
