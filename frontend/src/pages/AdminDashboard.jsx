import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://localhost:8080/api';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [tickets, setTickets] = useState([]);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
    fetchTickets();
  }, []);

  const fetchUsers = async () => {
    const res = await fetch(`${API_BASE}/admin/users`, { credentials: 'include' });
    if (res.ok) setUsers(await res.json());
  };

  const fetchTickets = async () => {
    const res = await fetch(`${API_BASE}/tickets`, { credentials: 'include' });
    if (res.ok) setTickets(await res.json());
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    const res = await fetch(`${API_BASE}/admin/users/${userId}`, {
      method: 'DELETE',
      credentials: 'include'
    });
    if (res.ok) fetchUsers();
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const stats = {
    totalUsers: users.length,
    totalTickets: tickets.length,
    openTickets: tickets.filter(t => t.status === 'OPEN').length,
    inProgressTickets: tickets.filter(t => t.status === 'IN_PROGRESS').length
  };

  return (
    <div>
      <nav className="nav">
        <div className="nav-content">
          <div>
            <Link to="/" style={{ textDecoration: 'none', color: '#2563eb', fontWeight: '500' }}>← Back</Link>
            <h2>Admin Dashboard</h2>
            <p style={{ fontSize: '14px', color: '#64748b' }}>{user?.name}</p>
          </div>
          <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="grid-2" style={{ marginBottom: '24px' }}>
          <div className="card">
            <h3 style={{ color: '#64748b', marginBottom: '8px' }}>Total Users</h3>
            <h1>{stats.totalUsers}</h1>
          </div>
          <div className="card">
            <h3 style={{ color: '#64748b', marginBottom: '8px' }}>Total Tickets</h3>
            <h1>{stats.totalTickets}</h1>
          </div>
          <div className="card">
            <h3 style={{ color: '#92400e', marginBottom: '8px' }}>Open Tickets</h3>
            <h1 style={{ color: '#92400e' }}>{stats.openTickets}</h1>
          </div>
          <div className="card">
            <h3 style={{ color: '#1e40af', marginBottom: '8px' }}>In Progress</h3>
            <h1 style={{ color: '#1e40af' }}>{stats.inProgressTickets}</h1>
          </div>
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '20px' }}>Users</h2>
          {users.length === 0 ? (
            <p style={{ color: '#64748b' }}>No users found</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <th style={{ textAlign: 'left', padding: '12px' }}>Name</th>
                    <th style={{ textAlign: 'left', padding: '12px' }}>Email</th>
                    <th style={{ textAlign: 'left', padding: '12px' }}>Role</th>
                    <th style={{ textAlign: 'left', padding: '12px' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '12px' }}>{u.name}</td>
                      <td style={{ padding: '12px' }}>{u.email}</td>
                      <td style={{ padding: '12px' }}>
                        <span className="status-badge" style={{ background: '#e0e7ff', color: '#3730a3' }}>{u.role}</span>
                      </td>
                      <td style={{ padding: '12px' }}>
                        <button onClick={() => handleDeleteUser(u.id)} className="btn btn-danger" style={{ fontSize: '12px', padding: '6px 12px' }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
