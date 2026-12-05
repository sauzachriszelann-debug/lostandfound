export default function TopHeader() {
  return (
    <header className="top-header">
      <h1>Dashboard</h1>
      <div className="header-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
          strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input type="text" id="header-search-input" placeholder="Search reports..." />
        <button type="button" className="header-search-clear hidden" id="header-search-clear-btn"
          aria-label="Clear search">&times;</button>
      </div>
    </header>
  );
}
