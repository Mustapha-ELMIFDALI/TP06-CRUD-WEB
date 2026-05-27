export default function DeleteModal({ show, user, onClose, onConfirm, loading }) {
  if (!show || !user) return null;

  return (
    <div className="modal show d-block" style={{background:'rgba(0,0,0,0.5)'}}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-body text-center p-5">
            <div style={{background:'#fef2f2', borderRadius:'50%', width:'80px', height:'80px', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem'}}>
              <i className="bi bi-trash3-fill text-danger" style={{fontSize:'2rem'}}></i>
            </div>
            <h5 className="fw-bold mb-2">Supprimer l'utilisateur</h5>
            <p className="text-muted mb-1">Vous êtes sur le point de supprimer :</p>
            <p className="fw-bold fs-5 mb-3">{user.prenom} {user.nom}</p>
            <p className="text-muted small">Cette action est <strong>irréversible</strong>. Toutes les données associées seront définitivement supprimées.</p>
          </div>
          <div className="modal-footer justify-content-center border-0 pb-4 gap-2">
            <button className="btn btn-light px-4" onClick={onClose}>Annuler</button>
            <button className="btn btn-danger px-4" onClick={onConfirm} disabled={loading}>
              {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-trash3 me-2"></i>}
              Supprimer définitivement
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
