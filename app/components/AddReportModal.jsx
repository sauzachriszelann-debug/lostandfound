export default function AddReportModal() {
  return (
    <section id="add-report-section" className="modal-overlay hidden">
      <div className="modal-content">
        <button type="button" className="modal-close" id="close-add-report-btn"
          aria-label="Close Add Report dialog">&times;</button>
    
        <div className="section-heading">
          <h2>Add a Report</h2>
          <span className="hint">Fill in the details of a lost or found item</span>
        </div>
        <div className="form-panel">
          <form id="report-form">
    
            <div className="form-error" id="form-error-message"></div>
    
            <div className="field-group">
              <label htmlFor="item-name">Item Name</label>
              <input type="text" id="item-name" name="item-name" placeholder="e.g. Blue Backpack" />
            </div>
    
            <div className="field-group">
              <label>Report Type</label>
              <div className="report-type-choice">
                <label><input type="radio" name="report-type" value="lost" defaultChecked /> Lost</label>
                <label><input type="radio" name="report-type" value="found" /> Found</label>
              </div>
            </div>
    
            <div className="field-group">
              <label htmlFor="item-category">Category</label>
              <select id="item-category" name="item-category">
                <option value="">Select a category</option>
                <option value="electronics">Electronics</option>
                <option value="documents">Documents / IDs</option>
                <option value="accessories">Accessories</option>
                <option value="clothing">Clothing</option>
                <option value="bags">Bags</option>
                <option value="other">Other</option>
              </select>
            </div>
    
            <div className="field-group">
              <label htmlFor="item-location">Location</label>
              <input type="text" id="item-location" name="item-location"
                placeholder="e.g. Main Library, 2nd Floor" />
            </div>
    
            <div className="field-group">
              <label htmlFor="item-date">Date</label>
              <input type="date" id="item-date" name="item-date" />
            </div>
    
            <div className="field-group">
              <label htmlFor="item-contact">Contact Information</label>
              <input type="text" id="item-contact" name="item-contact" placeholder="Email or phone number" />
            </div>
    
            <div className="field-group full">
              <label htmlFor="item-description">Description</label>
              <textarea id="item-description" name="item-description"
                placeholder="Add distinguishing details (color, brand, contents, etc.)"></textarea>
            </div>
    
            <div className="form-actions">
              <button type="submit" className="btn-primary" id="submit-report-btn">Submit Report</button>
              <button type="reset" className="btn-reset">Clear Form</button>
            </div>
    
          </form>
        </div>
      </div>
    </section>
  );
}
