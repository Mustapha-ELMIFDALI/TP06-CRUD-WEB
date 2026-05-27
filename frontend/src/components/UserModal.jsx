import { useState, useEffect } from 'react';

const empty = { nom: '', prenom: '', email: '', telephone: '', role: 'utilisateur', statut: 'actif' };

export default function UserModal({ show, user, onClose, onSave }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (show) {
      setForm(user ? { ...user } : { ...empty });
      setErrors({});
    }
  }, [show, user]);

  const validate = () => {
    const e = {};
    if (!form.nom.trim()) e.nom = 'Le nom est obligatoire';
    if (!form.prenom.trim()) e.prenom = 'Le prénom est obligatoire';
    if (!form.email.trim()) e.email = "L'email est obligatoire";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email invalide';
    if (form.telephone && !/^[0-9+\s\-()]{6,15}$/.test(form.telephone)) e.telephone = 'Téléphone invalide';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      setErrors({ api: err.response?.data?.message || 'Erreur serveur' });
    } finally {
      setLoading(false);
    }
  };

  const set = (k, v) => { setForm(p => ({...p, [k]: v})); setErrors(p => ({...p, [k]: ''})); };

  if (!show) return null;

  return (
    <div className="modal show d-block" style={{background:'rgba(0,0,0,0.5)'}}>
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          <div className="modal-header px-4 py-3">
            <div className="d-flex align-items-center gap-2">
              <div style={{background: user ? '#f59e0b' : '#3b82f6', borderRadius:'8px', width:'36px', height:'36px', display:'flex', alignItems:'center', justifyContent:'center'}}>
                <i className={`bi ${user ? 'bi-pencil-fill' : 'bi-person-plus-fill'} text-white`}></i>
              </div>
              <div>
                <h5 className="modal-title mb-0 fw-bold">{user ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'}</h5>
                <small className="text-muted">{user ? `Édition de ${user.prenom} ${user.nom}` : 'Remplissez les informations ci-dessous'}</small>
              </div>
            </div>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body px-4 py-3">
              {errors.api && <div className="alert alert-danger d-flex align-items-center gap-2 py-2"><i className="bi bi-exclamation-triangle-fill"></i>{errors.api}</div>}

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Nom <span className="text-danger">*</span></label>
                  <input className={`form-control ${errors.nom ? 'is-invalid' : ''}`} value={form.nom} onChange={e=>set('nom',e.target.value)} placeholder="Ex: Elmifdali" />
                  {errors.nom && <div className="invalid-feedback">{errors.nom}</div>}
                </div>
                <div className="col-md-6">
                  <label className="form-label">Prénom <span className="text-danger">*</span></label>
                  <input className={`form-control ${errors.prenom ? 'is-invalid' : ''}`} value={form.prenom} onChange={e=>set('prenom',e.target.value)} placeholder="Ex: Mustapha" />
                  {errors.prenom && <div className="invalid-feedback">{errors.prenom}</div>}
                </div>
                <div className="col-md-8">
                  <label className="form-label">Email <span className="text-danger">*</span></label>
                  <div className="input-group">
                    <span className="input-group-text"><i className="bi bi-envelope"></i></span>
                    <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} value={form.email} onChange={e=>set('email',e.target.value)} placeholder="exemple@email.com" />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>
                </div>
                <div className="col-md-4">
                  <label className="form-label">Téléphone</label>
                  <div className="input-group">
                    <span className="input-group-text"><i className="bi bi-phone"></i></span>
                    <input className={`form-control ${errors.telephone ? 'is-invalid' : ''}`} value={form.telephone || ''} onChange={e=>set('telephone',e.target.value)} placeholder="0612345678" />
                    {errors.telephone && <div className="invalid-feedback">{errors.telephone}</div>}
                  </div>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Rôle</label>
                  <select className="form-select" value={form.role} onChange={e=>set('role',e.target.value)}>
                    <option value="utilisateur">Utilisateur</option>
                    <option value="moderateur">Modérateur</option>
                    <option value="admin">Administrateur</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Statut</label>
                  <select className="form-select" value={form.statut} onChange={e=>set('statut',e.target.value)}>
                    <option value="actif">Actif</option>
                    <option value="inactif">Inactif</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="modal-footer px-4 py-3">
              <button type="button" className="btn btn-light" onClick={onClose}>
                <i className="bi bi-x-lg me-1"></i>Annuler
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className={`bi ${user ? 'bi-check-lg' : 'bi-plus-lg'} me-1`}></i>}
                {user ? 'Enregistrer les modifications' : 'Créer l\'utilisateur'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
