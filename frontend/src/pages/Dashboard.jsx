import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStats, getUtilisateurs } from '../services/api';

const avatarColors = ['#3b82f6','#8b5cf6','#ec4899','#f59e0b','#10b981','#ef4444','#06b6d4'];

function getAvatarColor(name) {
  let hash = 0;
  for (let c of name) hash = c.charCodeAt(0) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
}

function getInitials(prenom, nom) {
  return `${prenom?.[0] || ''}${nom?.[0] || ''}`.toUpperCase();
}

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, actifs: 0, inactifs: 0, admins: 0 });
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getStats(), getUtilisateurs()])
      .then(([s, u]) => {
        setStats(s.data.data);
        setRecent(u.data.data.slice(0, 5));
      })
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    { label: 'Total Utilisateurs', value: stats.total, icon: 'bi-people-fill', bg: '#eff6ff', iconBg: '#3b82f6', textColor: '#1d4ed8' },
    { label: 'Utilisateurs Actifs', value: stats.actifs, icon: 'bi-check-circle-fill', bg: '#f0fdf4', iconBg: '#16a34a', textColor: '#15803d' },
    { label: 'Utilisateurs Inactifs', value: stats.inactifs, icon: 'bi-x-circle-fill', bg: '#fef2f2', iconBg: '#dc2626', textColor: '#b91c1c' },
    { label: 'Administrateurs', value: stats.admins, icon: 'bi-shield-fill-check', bg: '#faf5ff', iconBg: '#7c3aed', textColor: '#6d28d9' },
  ];

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{minHeight:'60vh'}}>
      <div className="text-center">
        <div className="spinner-border text-primary mb-3" style={{width:'3rem', height:'3rem'}}></div>
        <p className="text-muted">Chargement du tableau de bord...</p>
      </div>
    </div>
  );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1" style={{color:'#1e293b'}}>Vue d'ensemble</h4>
          <p className="text-muted mb-0 small">Bienvenue sur votre tableau de bord de gestion</p>
        </div>
        <Link to="/ajouter" className="btn btn-primary d-flex align-items-center gap-2">
          <i className="bi bi-plus-lg"></i>
          <span>Nouvel utilisateur</span>
        </Link>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        {statCards.map((s, i) => (
          <div key={i} className="col-sm-6 col-xl-3">
            <div className="card stat-card shadow-sm" style={{background: s.bg}}>
              <div className="stat-icon" style={{background: s.iconBg}}>
                <i className={`bi ${s.icon} text-white`}></i>
              </div>
              <div>
                <div className="stat-value" style={{color: s.textColor}}>{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent users */}
      <div className="card table-card">
        <div className="card-header bg-white border-0 px-4 py-3 d-flex justify-content-between align-items-center">
          <div>
            <h6 className="fw-bold mb-0">Utilisateurs récents</h6>
            <small className="text-muted">Les 5 derniers utilisateurs créés</small>
          </div>
          <Link to="/utilisateurs" className="btn btn-sm btn-outline-primary">
            Voir tous <i className="bi bi-arrow-right ms-1"></i>
          </Link>
        </div>
        <div className="table-responsive">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>Utilisateur</th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Statut</th>
                <th>Inscription</th>
              </tr>
            </thead>
            <tbody>
              {recent.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-4 text-muted">Aucun utilisateur trouvé</td></tr>
              ) : recent.map(u => (
                <tr key={u.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div className="avatar" style={{background: getAvatarColor(u.nom)}}>
                        {getInitials(u.prenom, u.nom)}
                      </div>
                      <div>
                        <div className="fw-semibold" style={{fontSize:'0.9rem'}}>{u.prenom} {u.nom}</div>
                        <div className="text-muted" style={{fontSize:'0.78rem'}}>#{u.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-muted">{u.email}</td>
                  <td><RoleBadge role={u.role} /></td>
                  <td><StatutBadge statut={u.statut} /></td>
                  <td className="text-muted">{new Date(u.date_creation).toLocaleDateString('fr-FR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info card */}
      <div className="row g-3 mt-1">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm" style={{borderRadius:'12px', background:'linear-gradient(135deg,#1e293b,#334155)'}}>
            <div className="card-body p-4 text-white">
              <h6 className="fw-bold mb-2"><i className="bi bi-info-circle me-2"></i>À propos de ce TP</h6>
              <p className="mb-0 small opacity-75">Application CRUD complète pour la gestion des utilisateurs. Développée avec React.js, Express.js et MySQL dans le cadre du module Technologies Web — Master SDIA 1.</p>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-0 shadow-sm" style={{borderRadius:'12px'}}>
            <div className="card-body p-4">
              <h6 className="fw-bold mb-3"><i className="bi bi-gear me-2 text-primary"></i>Stack technique</h6>
              <div className="d-flex flex-wrap gap-2">
                {['React.js','Express.js','MySQL','Bootstrap 5','Node.js','Axios'].map(t => (
                  <span key={t} className="badge bg-primary-subtle text-primary border border-primary-subtle">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RoleBadge({ role }) {
  const cfg = {
    admin: { bg:'#faf5ff', color:'#7c3aed', border:'#c4b5fd', label:'Admin', icon:'bi-shield-fill-check' },
    moderateur: { bg:'#eff6ff', color:'#1d4ed8', border:'#93c5fd', label:'Modérateur', icon:'bi-person-badge-fill' },
    utilisateur: { bg:'#f0fdf4', color:'#15803d', border:'#86efac', label:'Utilisateur', icon:'bi-person-fill' },
  };
  const c = cfg[role] || cfg.utilisateur;
  return (
    <span style={{background:c.bg, color:c.color, border:`1px solid ${c.border}`, borderRadius:'6px', padding:'0.25em 0.6em', fontSize:'0.75rem', fontWeight:600}}>
      <i className={`bi ${c.icon} me-1`}></i>{c.label}
    </span>
  );
}

function StatutBadge({ statut }) {
  return statut === 'actif'
    ? <span className="badge bg-success-subtle text-success border border-success-subtle"><i className="bi bi-circle-fill me-1" style={{fontSize:'0.45rem'}}></i>Actif</span>
    : <span className="badge bg-danger-subtle text-danger border border-danger-subtle"><i className="bi bi-circle-fill me-1" style={{fontSize:'0.45rem'}}></i>Inactif</span>;
}
