import { useEffect, useState } from 'react';
import API from '../api/axios';

const resultColor = { Won:'#2e7d32', Lost:'#c62828', Draw:'#f57c00', Upcoming:'#1565c0' };

const Matches = () => {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    API.get('/matches').then(res => setMatches(res.data)).catch(console.error);
  }, []);

  return (
    <div style={{ padding:'32px' }}>
      <h2>Matches</h2>
      {matches.length === 0 ? <p>No matches found.</p> : (
        <table style={{ width:'100%', borderCollapse:'collapse', marginTop:'20px' }}>
          <thead>
            <tr style={{ background:'#f5f5f5', textAlign:'left' }}>
              {['Opponent','Venue','Date','Format','Result','Score'].map(h => (
                <th key={h} style={{ padding:'10px 14px', fontSize:'13px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matches.map(m => (
              <tr key={m._id} style={{ borderBottom:'1px solid #eee' }}>
                <td style={{ padding:'10px 14px' }}>{m.opponent}</td>
                <td style={{ padding:'10px 14px', fontSize:'13px', color:'#666' }}>{m.venue}</td>
                <td style={{ padding:'10px 14px', fontSize:'13px' }}>{new Date(m.date).toLocaleDateString()}</td>
                <td style={{ padding:'10px 14px' }}><span style={{ background:'#e3f2fd', color:'#1565c0', padding:'2px 8px', borderRadius:'12px', fontSize:'12px' }}>{m.format}</span></td>
                <td style={{ padding:'10px 14px' }}><span style={{ color: resultColor[m.result] || '#333', fontWeight:'500' }}>{m.result}</span></td>
                <td style={{ padding:'10px 14px', fontSize:'13px' }}>{m.nepalScore} {m.oppScore ? `/ ${m.oppScore}` : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Matches;