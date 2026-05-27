import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Utilisateurs from './pages/Utilisateurs';
import AjouterUtilisateur from './pages/AjouterUtilisateur';

export default function App() {
  return (
    <div style={{display:'flex'}}>
      <Sidebar />
      <div className="main-content">
        <Topbar />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/utilisateurs" element={<Utilisateurs />} />
            <Route path="/ajouter" element={<AjouterUtilisateur />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
