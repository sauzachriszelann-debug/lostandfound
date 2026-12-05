export default function Dashboard() {
  return (
    <section id="dashboard-section">
      <div className="section-heading">
        <h2>Dashboard Overview</h2>
        <span className="hint">Counts will update automatically once reports are added</span>
      </div>
      <div className="dashboard">
        <div className="counter-card">
          <div className="counter-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
              strokeLinejoin="round">
              <path d="M9 11l3 3L22 4"></path>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
            </svg>
          </div>
          <div>
            <div className="value" id="total-count">0</div>
            <div className="label">Total Reports</div>
          </div>
        </div>
        <div className="counter-card lost">
          <div className="counter-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
              strokeLinejoin="round">
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <div>
            <div className="value" id="lost-count">0</div>
            <div className="label">Lost Items</div>
          </div>
        </div>
        <div className="counter-card found">
          <div className="counter-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
              strokeLinejoin="round">
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
          </div>
          <div>
            <div className="value" id="found-count">0</div>
            <div className="label">Found Items</div>
          </div>
        </div>
      </div>
    </section>
  );
}
