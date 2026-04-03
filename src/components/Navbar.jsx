import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>Cricket Nepal</Link>
      <div style={styles.links}>
        <Link to="/players" style={styles.link}>Players</Link>
        <Link to="/matches"  style={styles.link}>Matches</Link>
        <Link to="/news"     style={styles.link}>News</Link>
        {user ? (
          <>
            <Link to="/admin" style={styles.link}>Dashboard</Link>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <Link to="/login" style={styles.link}>Admin Login</Link>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav:   { display:'flex', justifyContent:'space-between', alignItems:'center',
           padding:'12px 32px', background:'#1a1a2e', color:'#fff' },
  brand: { color:'#e94560', fontWeight:'bold', fontSize:'20px', textDecoration:'none' },
  links: { display:'flex', gap:'20px', alignItems:'center' },
  link:  { color:'#fff', textDecoration:'none', fontSize:'14px' },
  btn:   { background:'#e94560', color:'#fff', border:'none', padding:'6px 14px',
           borderRadius:'6px', cursor:'pointer', fontSize:'14px' },
};

export default Navbar;