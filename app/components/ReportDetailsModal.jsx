export default function ReportDetailsModal() {
  return (
    <section id="details-modal" className="details-modal-overlay hidden" aria-hidden="true">
      <div className="details-modal-card" role="dialog" aria-modal="true" aria-labelledby="details-modal-title">
        <div className="details-modal-header">
          <div className="details-title-row">
            <h2 id="details-modal-title">Item Details</h2>
            <span id="details-status-badge" className="details-status-badge lost">Lost</span>
          </div>
          <button type="button" className="details-close-btn" id="details-close-btn" aria-label="Close details modal">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
    
        <div className="details-modal-body">
          <div className="details-image-preview">Optional item image preview</div>
    
          <div className="details-meta-grid">
            <div className="details-meta-pill">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                strokeLinejoin="round" aria-hidden="true">
                <path d="M20 7h-9"></path>
                <path d="M14 17H5"></path>
                <circle cx="17" cy="17" r="3"></circle>
                <circle cx="7" cy="7" r="3"></circle>
              </svg>
              <span className="details-meta-text">
                <span className="details-meta-label">Category</span>
                <span className="details-meta-value" id="details-category">-</span>
              </span>
            </div>
    
            <div className="details-meta-pill">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                strokeLinejoin="round" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span className="details-meta-text">
                <span className="details-meta-label">Location</span>
                <span className="details-meta-value" id="details-location">-</span>
              </span>
            </div>
    
            <div className="details-meta-pill">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                <path d="M16 2v4"></path>
                <path d="M8 2v4"></path>
                <path d="M3 10h18"></path>
              </svg>
              <span className="details-meta-text">
                <span className="details-meta-label">Date</span>
                <span className="details-meta-value" id="details-date">-</span>
              </span>
            </div>
    
            <div className="details-meta-pill">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                strokeLinejoin="round" aria-hidden="true">
                <path 
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.32 1.77.6 2.61a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.47-1.12a2 2 0 0 1 2.11-.45c.84.28 1.71.48 2.61.6A2 2 0 0 1 22 16.92Z">
                </path>
              </svg>
              <span className="details-meta-text">
                <span className="details-meta-label">Contact</span>
                <span className="details-meta-value" id="details-contact">-</span>
              </span>
            </div>
          </div>
    
          <div className="details-description-box">
            <h3>Full Description</h3>
            <div id="details-description">No description provided.</div>
          </div>
        </div>
    
        <div className="details-modal-footer">
          <button type="button" className="details-action-primary" id="details-claim-btn">Mark as Claimed</button>
          <button type="button" className="details-action-secondary" id="details-edit-btn">Edit Report</button>
          <button type="button" className="details-action-text" id="details-footer-close-btn">Close</button>
        </div>
      </div>
    </section>
  );
}
