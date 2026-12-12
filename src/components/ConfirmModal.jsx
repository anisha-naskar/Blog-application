export default function ConfirmModal({ title, onConfirm, onCancel, busy }) {
  return (
    <div className="overlay" onClick={onCancel}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="modal-emoji">🗑️</div>
        <h3>Delete this blog?</h3>
        <p>“{title}” will be removed permanently. This can't be undone.</p>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onCancel} disabled={busy}>Keep it</button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={busy}>
            {busy ? "Deleting…" : "Delete blog"}
          </button>
        </div>
      </div>
    </div>
  );
}
