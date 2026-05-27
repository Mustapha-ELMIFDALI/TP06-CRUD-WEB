import { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;

  const config = {
    success: { icon: 'bi-check-circle-fill', bg: '#16a34a', label: 'Succès' },
    error: { icon: 'bi-x-circle-fill', bg: '#dc2626', label: 'Erreur' },
    warning: { icon: 'bi-exclamation-triangle-fill', bg: '#d97706', label: 'Attention' },
  };
  const c = config[type] || config.success;

  return (
    <div className="toast-container position-fixed bottom-0 end-0 p-3">
      <div className="toast show align-items-center text-white border-0" style={{background: c.bg, borderRadius:'12px', minWidth:'320px'}}>
        <div className="d-flex">
          <div className="toast-body d-flex align-items-center gap-2">
            <i className={`bi ${c.icon}`}></i>
            <div>
              <strong>{c.label}</strong>
              <div style={{fontSize:'0.85rem', opacity:0.9}}>{message}</div>
            </div>
          </div>
          <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={onClose}></button>
        </div>
      </div>
    </div>
  );
}
