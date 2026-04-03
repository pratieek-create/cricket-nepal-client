import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar          from './components/Navbar';
import PrivateRoute    from './components/PrivateRoute';
import Home            from './pages/Home';
import Players         from './pages/Players';
import Matches         from './pages/Matches';
import News            from './pages/News';
import Login           from './pages/Login';
import Register        from './pages/Register';
import AdminDashboard  from './pages/AdminDashboard';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/players" element={<Players />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/news"    element={<News />} />
        <Route path="/login"   element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin"   element={
          <PrivateRoute><AdminDashboard /></PrivateRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;