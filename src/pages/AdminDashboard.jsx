import { useState } from 'react';
import API from '../api/axios';

const AdminDashboard = () => {
  const [form, setForm]       = useState({ name:'', role:'Batsman', team:'Nepal National Team' });
  const [message, setMessage] = useState('');

  const handleAddPlayer = async (e) => {
    e.preventDefault();
    try {
      await API.post('/players', form);
      setMessage('Player added successfully!');
      setForm({ name:'', role:'Batsman', team:'Nepal National Team' });
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error adding player');
    }
  };

  return (
    <div style={{ padding:'32px', maxWidth:'500px' }}>
      <h2>Admin Dashboard</h2>
      <h3 style={{ marginTop:'24px' }}>Add New Player</h3>
      {message && <p style={{ color:'green' }}>{message}</p>}
      <form onSubmit={handleAddPlayer}>
        <input placeholder="Player name" value={form.name}
          onChange={e => setForm({...form, name: e.target.value})}
          style={input} required />
        <select value={form.role} onChange={e => setForm({...form, role: e.target.value})} style={input}>
          {['Batsman','Bowler','All-rounder','Wicketkeeper'].map(r => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <input placeholder="Team" value={form.team}
          onChange={e => setForm({...form, team: e.target.value})}
          style={input} />
        <button type="submit" style={btn}>Add Player</button>
      </form>
    </div>
  );
};

const input = { width:'100%', padding:'10px 12px', margin:'0 0 12px', border:'1px solid #ddd',
  borderRadius:'8px', fontSize:'14px', boxSizing:'border-box' };
const btn   = { padding:'10px 24px', background:'#1a1a2e', color:'#fff',
  border:'none', borderRadius:'8px', fontSize:'14px', cursor:'pointer' };

export default AdminDashboard;