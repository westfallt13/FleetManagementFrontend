import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import DriverManagement from './pages/DriverManagement';
import VehicleManagement from './pages/VehicleManagement';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav style={{ padding: '10px', background: '#333', color: 'white', marginBottom: '20px' }}>
          <h1>Fleet Management System</h1>
          <ul style={{ display: 'flex', listStyle: 'none', gap: '15px', padding: 0 }}>
            <li><Link to="/drivers" style={{ color: 'white' }}>Drivers</Link></li>
            <li><Link to="/vehicles" style={{ color: 'white' }}>Vehicles</Link></li>
          </ul>
        </nav>
        
        <main style={{ padding: '0 20px' }}>
          <Routes>
            <Route path="/drivers" element={<DriverManagement />} />
            <Route path="/vehicles" element={<VehicleManagement />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;