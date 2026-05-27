import { useState, useEffect, useCallback } from 'react';
import { getUtilisateurs, createUtilisateur, updateUtilisateur, deleteUtilisateur } from '../services/api';
import UserModal from '../components/UserModal';
import DeleteModal from '../components/DeleteModal';
import Toast from '../components/Toast';

const avatarColors = ['#3b82f6','#8b5cf6','#ec4899','#f59e0b','#10b981','#ef4444','#06b6d4'];
function getAvatarColor(name) {
  let hash = 0;
  for (let c of name) hash = c.charCodeAt(0) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
}
function getInitials(prenom, nom) {
  return `${prenom?.[0] || ''}${nom?.[0] || ''}`.toUpperCase();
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

const PER_PAGE = 8;

export default function Utilisateurs() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [filterStatut, setFilterStatut] = useState('');
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [showDel, setShowDel] = useState(false);
  const [selected, setSelected] = useState(null);
  const [delLoading, setDelLoading] = useState(false);
  const [toast, setToast] = useState({ msg: '', type: 'success' });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getUtilisateurs();
      setUsers(res.data.data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    let r = [...users];
    if (search) r = r.filter(u => `${u.nom} ${u.prenom} ${u.email}`.toLowerCase().includes(search.toLowerCase()));
    if (filterRole) r = r.filter(u => u.role === filterRole);
    if (filterStatut) r = r.filter(u => u.statut === filterStatut);
    setFiltered(r);
    setPage(1);
  }, [users, search, filterRole, filterStatut]);

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);

  const notify = (msg, type = 'success') => setToast({ msg, type });

  const handleSave = async (form) => {
    if (selected) {
      await updateUtilisateur(selected.id, form);
      notify('Utilisateur mis à jour avec succès');
    } else {
      await createUtilisateur(form);
      notify('Utilisateur créé avec succès');
    }
    await load();
  };

  const handleDelete = async () => {
    setDelLoading(true);
    try {
      await deleteUtilisateur(selected.id);
      notify('Utilisateur supprimé avec succès');
      setShowDel(false);
      setSelected(null);
      await load();
    } catch {
      notify('Erreur lors de la suppression', 'error');
    } finally {
      setDelLoading(false);
    }
  };

  return (
    <div>
      <Toast message={toast.msg} type={toast.type} onClose={() => setToast({msg:'',type:'success'})} />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1" style={{color:'#1e293b'}}>Utilisateurs</h4>
          <p className="text-muted mb-0 small">{filtered.length} utilisateur(s) trouvé(s)</p>
        </div>
        <button className="btn btn-primary d-flex align-items-center gap-2" onClick={() => { setSelected(null); setShowForm(true); }}>
          <i className="bi bi-plus-lg"></i><span>Ajouter</span>
        </button>
      </div>

      {/* Filters */}
      <div className="card border-0 shadow-sm mb-4" style={{borderRadius:'12px'}}>
        <div className="card-body p-3">
          <div className="row g-2">
            <div className="col-md-5">
              <div className="search-wrapper">
                <i className="bi bi-search"></i>
                <input className="form-control" placeholder="Rechercher par nom, prénom ou email..." value={search} onChange={e=>setSearch(e.target.value)} />
              </div>
            </div>
            <div className="col-md-3">
              <select className="form-select" value={filterRole} onChange={e=>setFilterRole(e.target.value)}>
                <option value="">Tous les rôles</option>
                <option value="admin">Administrateur</option>
                <option value="moderateur">Modérateur</option>
                <option value="utilisateur">Utilisateur</option>
              </select>
            </div>
            <div className="col-md-2">
              <select className="form-select" value={filterStatut} onChange={e=>setFilterStatut(e.target.value)}>
                <option value="">Tous les statuts</option>
                <option value="actif">Actif</option>
                <option value="inactif">Inactif</option>
              </select>
            </div>
            <div className="col-md-2">
              <button className="btn btn-outline-secondary w-100" onClick={() => { setSearch(''); setFilterRole(''); setFilterStatut(''); }}>
                <i className="bi bi-arrow-counterclockwise me-1"></i>Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card table-card">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary"></div>
            <p className="mt-2 text-muted">Chargement...</p>
          </div>
        ) : paginated.length === 0 ? (
          <div className="empty-state">
            <i className="bi bi-inbox"></i>
            <h5>Aucun utilisateur trouvé</h5>
            <p>Modifiez vos filtres ou ajoutez un nouvel utilisateur.</p>
          </div>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table mb-0">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Utilisateur</th>
                    <th>Email</th>
                    <th>Téléphone</th>
                    <th>Rôle</th>
                    <th>Statut</th>
                    <th>Date création</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((u, i) => (
                    <tr key={u.id}>
                      <td className="text-muted">{(page-1)*PER_PAGE + i + 1}</td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div className="avatar" style={{background: getAvatarColor(u.nom)}}>
                            {getInitials(u.prenom, u.nom)}
                          </div>
                          <div>
                            <div className="fw-semibold" style={{fontSize:'0.9rem'}}>{u.prenom} {u.nom}</div>
                            <div className="text-muted" style={{fontSize:'0.75rem'}}>ID: {u.id}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <a href={`mailto:${u.email}`} className="text-decoration-none text-muted" style={{fontSize:'0.88rem'}}>
                          <i className="bi bi-envelope me-1"></i>{u.email}
                        </a>
                      </td>
                      <td className="text-muted">{u.telephone || <span className="text-muted fst-italic">—</span>}</td>
                      <td><RoleBadge role={u.role} /></td>
                      <td>
                        {u.statut === 'actif'
                          ? <span className="badge bg-success-subtle text-success border border-success-subtle"><i className="bi bi-circle-fill me-1" style={{fontSize:'0.45rem'}}></i>Actif</span>
                          : <span className="badge bg-danger-subtle text-danger border border-danger-subtle"><i className="bi bi-circle-fill me-1" style={{fontSize:'0.45rem'}}></i>Inactif</span>
                        }
                      </td>
                      <td className="text-muted" style={{fontSize:'0.85rem'}}>{new Date(u.date_creation).toLocaleDateString('fr-FR')}</td>
                      <td>
                        <div className="d-flex gap-1">
                          <button className="btn btn-sm btn-outline-primary" title="Modifier" onClick={() => { setSelected(u); setShowForm(true); }}>
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button className="btn btn-sm btn-outline-danger" title="Supprimer" onClick={() => { setSelected(u); setShowDel(true); }}>
                            <i className="bi bi-trash3"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="card-footer bg-white border-0 d-flex justify-content-between align-items-center px-4 py-3">
                <small className="text-muted">
                  Affichage {(page-1)*PER_PAGE+1}–{Math.min(page*PER_PAGE, filtered.length)} sur {filtered.length}
                </small>
                <nav>
                  <ul className="pagination pagination-sm mb-0">
                    <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                      <button className="page-link" onClick={() => setPage(p=>p-1)}><i className="bi bi-chevron-left"></i></button>
                    </li>
                    {Array.from({length: totalPages}, (_, i) => i + 1).map(p => (
                      <li key={p} className={`page-item ${p === page ? 'active' : ''}`}>
                        <button className="page-link" onClick={() => setPage(p)}>{p}</button>
                      </li>
                    ))}
                    <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                      <button className="page-link" onClick={() => setPage(p=>p+1)}><i className="bi bi-chevron-right"></i></button>
                    </li>
                  </ul>
                </nav>
              </div>
            )}
          </>
        )}
      </div>

      <UserModal show={showForm} user={selected} onClose={() => { setShowForm(false); setSelected(null); }} onSave={handleSave} />
      <DeleteModal show={showDel} user={selected} onClose={() => { setShowDel(false); setSelected(null); }} onConfirm={handleDelete} loading={delLoading} />
    </div>
  );
}
