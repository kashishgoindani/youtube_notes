export default function StatusMessage({ status, errorMsg, notes, onDownload }) {
  if (status === "idle") {
    return (
      <div className="empty-state">
        <div className="empty-state__ring" aria-hidden="true">✦</div>
        <p className="empty-state__title">Ready to transform video content</p>
        <p className="empty-state__sub">Paste a YouTube URL above to get started</p>
      </div>
    );
  }

  if (status === "loading") {
    return (
      <div className="status-box status-box--loading">
        <span className="spin" aria-hidden="true">⟳</span>
        Processing your video… please wait (30 sec)
      </div>
    );
  }

  if (status === "success") {
    return (
      <>
        <div className="status-box status-box--success">
          ✓ Notes ready! Preview below or download.
        </div>

        {notes && (
          <div className="notes-preview">
            <pre className="notes-preview__text">{notes}</pre>
          </div>
        )}

        <button className="doc-link doc-link--download" onClick={onDownload}>
          ⬇ Download Notes (.txt)
        </button>
      </>
    );
  }

  if (status === "error") {
    return (
      <div className="status-box status-box--error">
        ✕ {errorMsg}
      </div>
    );
  }

  return null;
}
