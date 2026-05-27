import { useLocation } from 'react-router-dom';

const titles = {
  '/': 'Tableau de bord',
  '/utilisateurs': 'Liste des Utilisateurs',
  '/ajouter': 'Ajouter un Utilisateur',
};

export default function Topbar() {
  const { pathname } = useLocation();
  const title = titles[pathname] || 'Gestion des Utilisateurs';

  return (
    <div className="topbar">
      <div>
        <h5 className="mb-0 fw-700" style={{fontWeight:700, color:'#1e293b'}}>{title}</h5>
        <small className="text-muted">TP06 · Gestion CRUD des Utilisateurs</small>
      </div>
      <div className="d-flex align-items-center gap-3">
        <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-2">
          <i className="bi bi-circle-fill me-1" style={{fontSize:'0.5rem'}}></i>
          Serveur connecté
        </span>
        <div className="d-flex align-items-center gap-2">
          <div className="avatar" style={{background:'#3b82f6', width:'36px', height:'36px', fontSize:'0.85rem'}}>ME</div>
          <div>
            <div style={{fontSize:'0.85rem', fontWeight:600, color:'#1e293b'}}>Mustapha E.</div>
            <div style={{fontSize:'0.72rem', color:'#94a3b8'}}>Administrateur</div>
          </div>
        </div>
      </div>
    </div>
  );
}
