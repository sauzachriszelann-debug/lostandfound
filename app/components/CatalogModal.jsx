export default function CatalogModal() {
  return (
    <section id="catalog-modal" className="details-modal-overlay hidden" aria-hidden="true">
      <div className="details-modal-card catalog-modal-card" role="dialog" aria-modal="true"
        aria-labelledby="catalog-modal-title">
        <div className="details-modal-header">
          <div className="details-title-row">
            <h2 id="catalog-modal-title">All Submitted Reports</h2>
          </div>
          <button type="button" className="details-close-btn" id="catalog-close-btn"
            aria-label="Close all submitted reports modal">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
    
        <section id="filter-section">
          <div className="filter-bar">
            <div className="filter-field">
              <label htmlFor="keyword-filter">Search Keyword</label>
              <input type="text" id="keyword-filter" placeholder="Search item name or description" />
            </div>
            <div className="filter-field">
              <label htmlFor="type-filter">Report Type</label>
              <select id="type-filter">
                <option value="all">All</option>
                <option value="lost">Lost</option>
                <option value="found">Found</option>
              </select>
            </div>
            <div className="filter-field">
              <label htmlFor="filter-category">Category</label>
              <select id="filter-category">
                <option value="all">All Categories</option>
                <option value="electronics">Electronics</option>
                <option value="documents">Documents / IDs</option>
                <option value="accessories">Accessories</option>
                <option value="clothing">Clothing</option>
                <option value="bags">Bags</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="filter-field">
              <label htmlFor="filter-location">Location</label>
              <input type="text" id="filter-location" placeholder="e.g. Library" />
            </div>
            <button type="button" id="apply-filters">Apply Filters</button>
            <button type="button" id="clear-filter-btn" className="secondary">Clear</button>
          </div>
        </section>
    
        <div id="reports-list">
          <div className="placeholder-note">
            No reports yet. Once the form is connected, submitted items will be listed here as cards.
          </div>
        </div>
      </div>
    </section>
  );
}
