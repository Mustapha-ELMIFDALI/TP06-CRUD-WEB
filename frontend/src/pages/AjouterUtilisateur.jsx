import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createUtilisateur } from '../services/api';

const initial = { nom: '', prenom: '', email: '', telephone: '', role: 'utilisateur', statut: 'actif' };

export default function AjouterUtilisateur() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.nom.trim()) e.nom = 'Le nom est obligatoire';
    if (!form.prenom.trim()) e.prenom = 'Le prénom est obligatoire';
    if (!form.email.trim()) e.email = "L'email est obligatoire";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Format email invalide';
    if (form.telephone && !/^[0-9+\s\-()]{6,15}$/.test(form.telephone)) e.telephone = 'Numéro de téléphone invalide';
    return e;
  };

  const set = (k, v) => { setForm(p => ({...p, [k]: v})); setErrors(p => ({...p, [k]: ''})); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await createUtilisateur(form);
      setSuccess(true);
      setTimeout(() => navigate('/utilisateurs'), 2000);
    } catch (err) {
      setErrors({ api: err.response?.data?.message || 'Erreur lors de la création' });
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <div className="d-flex justify-content-center align-items-center" style={{minHeight:'60vh'}}>
      <div className="text-center">
        <div style={{background:'#f0fdf4', borderRadius:'50%', width:'100px', height:'100px', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem'}}>
          <i className="bi bi-check-circle-fill text-success" style={{fontSize:'3rem'}}></i>
        </div>
        <h4 className="fw-bold text-success mb-2">Utilisateur créé !</h4>
        <p className="text-muted">Redirection en cours...</p>
        <div className="spinner-border text-success mt-2" style={{width:'1.5rem', height:'1.5rem'}}></div>
      </div>
    </div>
  );

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8 col-xl-7">
        <div className="d-flex align-items-center gap-3 mb-4">
          <Link to="/utilisateurs" className="btn btn-outline-secondary btn-sm">
            <i className="bi bi-arrow-left me-1"></i>Retour
          </Link>
          <div>
            <h4 className="fw-bold mb-0" style={{color:'#1e293b'}}>Ajouter un utilisateur</h4>
            <small className="text-muted">Remplissez le formulaire ci-dessous</small>
          </div>
        </div>

        <div className="card border-0 shadow-sm" style={{borderRadius:'16px'}}>
          <div className="card-header bg-white border-0 px-4 pt-4 pb-0">
            <div className="d-flex align-items-center gap-3">
              <div style={{background:'#3b82f6', borderRadius:'12px', width:'48px', height:'48px', display:'flex', alignItems:'center', justifyContent:'center'}}>
                <i className="bi bi-person-plus-fill text-white fs-5"></i>
              </div>
              <div>
                <h6 className="fw-bold mb-0">Informations de l'utilisateur</h6>
                <small className="text-muted">Les champs marqués * sont obligatoires</small>
              </div>
            </div>
            <hr className="mt-3 mb-0" />
          </div>

          <form onSubmit={handleSubmit}>
            <div className="card-body px-4 py-4">
              {errors.api && (
                <div className="alert alert-danger d-flex align-items-center gap-2 mb-4">
                  <i className="bi bi-exclamation-triangle-fill"></i>
                  <span>{errors.api}</span>
                </div>
              )}

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Nom de famille <span className="text-danger">*</span></label>
                  <div className="input-group">
                    <span className="input-group-text"><i className="bi bi-person"></i></span>
                    <input className={`form-control ${errors.nom ? 'is-invalid' : ''}`} value={form.nom} onChange={e=>set('nom',e.target.value)} placeholder="Ex: Elmifdali" />
                    {errors.nom && <div className="invalid-feedback">{errors.nom}</div>}
                  </div>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Prénom <span className="text-danger">*</span></label>
                  <div className="input-group">
                    <span className="input-group-text"><i className="bi bi-person"></i></span>
                    <input className={`form-control ${errors.prenom ? 'is-invalid' : ''}`} value={form.prenom} onChange={e=>set('prenom',e.target.value)} placeholder="Ex: Mustapha" />
                    {errors.prenom && <div className="invalid-feedback">{errors.prenom}</div>}
                  </div>
                </div>
                <div className="col-12">
                  <label className="form-label">Adresse email <span className="text-danger">*</span></label>
                  <div className="input-group">
                    <span className="input-group-text"><i className="bi bi-envelope"></i></span>
                    <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} value={form.email} onChange={e=>set('email',e.target.value)} placeholder="exemple@domaine.com" />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>
                </div>
                <div className="col-12">
                  <label className="form-label">Numéro de téléphone</label>
                  <div className="input-group">
                    <span className="input-group-text"><i className="bi bi-phone"></i></span>
                    <input className={`form-control ${errors.telephone ? 'is-invalid' : ''}`} value={form.telephone} onChange={e=>set('telephone',e.target.value)} placeholder="0612345678" />
                    {errors.telephone && <div className="invalid-feedback">{errors.telephone}</div>}
                  </div>
                  <small className="text-muted">Facultatif — format: 0612345678</small>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Rôle</label>
                  <select className="form-select" value={form.role} onChange={e=>set('role',e.target.value)}>
                    <option value="utilisateur">👤 Utilisateur</option>
                    <option value="moderateur">🛡️ Modérateur</option>
                    <option value="admin">⚡ Administrateur</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Statut du compte</label>
                  <div className="d-flex gap-3 mt-2">
                    <div className="form-check">
                      <input className="form-check-input" type="radio" id="actif" value="actif" checked={form.statut === 'actif'} onChange={e=>set('statut',e.target.value)} />
                      <label className="form-check-label" htmlFor="actif"><span className="text-success fw-semibold">● Actif</span></label>
                    </div>
                    <div className="form-check">
                      <input className="form-check-input" type="radio" id="inactif" value="inactif" checked={form.statut === 'inactif'} onChange={e=>set('statut',e.target.value)} />
                      <label className="form-check-label" htmlFor="inactif"><span className="text-danger fw-semibold">● Inactif</span></label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview */}
              {(form.nom || form.prenom || form.email) && (
                <div className="mt-4 p-3 rounded-3" style={{background:'#f8fafc', border:'1px dashed #e2e8f0'}}>
                  <small className="text-muted fw-semibold d-block mb-2">Aperçu :</small>
                  <div className="d-flex align-items-center gap-3">
                    <div className="avatar" style={{background:'#3b82f6', width:'44px', height:'44px', fontSize:'1rem'}}>
                      {(form.prenom?.[0] || '?')}{(form.nom?.[0] || '')}
                    </div>
                    <div>
                      <div className="fw-bold">{form.prenom} {form.nom}</div>
                      <div className="text-muted small">{form.email}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="card-footer bg-white border-0 px-4 pb-4 d-flex gap-2 justify-content-end">
              <button type="button" className="btn btn-light" onClick={() => setForm(initial)}>
                <i className="bi bi-arrow-counterclockwise me-1"></i>Réinitialiser
              </button>
              <Link to="/utilisateurs" className="btn btn-outline-secondary">Annuler</Link>
              <button type="submit" className="btn btn-primary px-4" disabled={loading}>
                {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-plus-circle me-2"></i>}
                Créer l'utilisateur
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
