import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <div className="d-flex align-items-center gap-2 mb-1">
          <div style={{background:'#3b82f6', borderRadius:'8px', width:'32px', height:'32px', display:'flex', alignItems:'center', justifyContent:'center'}}>
            <i className="bi bi-people-fill text-white" style={{fontSize:'1rem'}}></i>
          </div>
          <h4 className="mb-0">UserManager</h4>
        </div>
        <p>Gestion des Utilisateurs</p>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-title">Navigation</div>
        <NavLink to="/" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} end>
          <i className="bi bi-grid-1x2-fill"></i>
          <span>Tableau de bord</span>
        </NavLink>
        <NavLink to="/utilisateurs" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          <i className="bi bi-people"></i>
          <span>Utilisateurs</span>
        </NavLink>
        <NavLink to="/ajouter" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          <i className="bi bi-person-plus"></i>
          <span>Ajouter Utilisateur</span>
        </NavLink>

        <div className="nav-section-title mt-2">Filtres rapides</div>
        <NavLink to="/utilisateurs?role=admin" className="nav-link">
          <i className="bi bi-shield-check"></i>
          <span>Administrateurs</span>
        </NavLink>
        <NavLink to="/utilisateurs?statut=actif" className="nav-link">
          <i className="bi bi-check-circle"></i>
          <span>Actifs</span>
        </NavLink>
        <NavLink to="/utilisateurs?statut=inactif" className="nav-link">
          <i className="bi bi-x-circle"></i>
          <span>Inactifs</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <p>TP06 — Technologies Web</p>
        <p>Master SDIA 1 · 2026</p>
      </div>
    </div>
  );
}
