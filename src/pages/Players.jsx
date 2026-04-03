import { useEffect, useState } from 'react';
import API from '../api/axios';

const Players = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/players')
      .then(res => setPlayers(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p style={{ padding:'40px' }}>Loading players...</p>;

  return (
    <div style={{ padding:'32px' }}>
      <h2>Players</h2>
      {players.length === 0 ? (
        <p>No players found.</p>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:'16px', marginTop:'20px' }}>
          {players.map(p => (
            <div key={p._id} style={card}>
              <h3 style={{ margin:'0 0 6px' }}>{p.name}</h3>
              <p style={{ margin:0, color:'#666', fontSize:'14px' }}>{p.role}</p>
              <p style={{ margin:'4px 0 0', fontSize:'13px', color:'#999' }}>{p.team}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const card = {
  border:'1px solid #eee', borderRadius:'10px', padding:'16px',
  background:'#fff', boxShadow:'0 2px 6px rgba(0,0,0,0.06)'
};

export default Players;