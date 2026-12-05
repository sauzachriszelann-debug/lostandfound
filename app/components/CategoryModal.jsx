export default function CategoryModal() {
  return (
    <section id="category-modal" className="details-modal-overlay hidden" aria-hidden="true">
      <div className="details-modal-card" role="dialog" aria-modal="true" aria-labelledby="category-modal-title">
        <div className="details-modal-header">
          <div className="details-title-row">
            <h2 id="category-modal-title">Add New Category</h2>
          </div>
          <button type="button" className="details-close-btn" id="category-modal-close-btn"
            aria-label="Close category modal">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
    
        <form id="category-form" className="category-form">
          <div className="field-group">
            <label htmlFor="category-name-input">Category Name</label>
            <input type="text" id="category-name-input" placeholder="e.g. Keys" />
          </div>
    
          <div className="field-group">
            <label htmlFor="category-icon-input">Category Icon</label>
            <select id="category-icon-input">
              <option value="💻">Laptop</option>
              <option value="👕">Shirt</option>
              <option value="🎒">Bag</option>
              <option value="🔑">Key</option>
              <option value="📄">File</option>
              <option value="🎧">Headphones</option>
            </select>
          </div>
    
          <div className="field-group">
            <label htmlFor="category-theme-input">Badge Color/Theme</label>
            <select id="category-theme-input">
              <option value="green">Green</option>
              <option value="orange">Orange</option>
              <option value="blue">Blue</option>
              <option value="gray">Gray</option>
            </select>
          </div>
    
          <div className="field-group">
            <label htmlFor="category-description-input">Description</label>
            <textarea id="category-description-input"
              placeholder="Describe what belongs in this category"></textarea>
          </div>
        </form>
    
        <div className="category-form-actions">
          <button type="button" className="details-action-text" id="cancel-category-btn">Cancel</button>
          <button type="submit" form="category-form" className="details-action-primary">Save Category</button>
        </div>
      </div>
    </section>
  );
}
