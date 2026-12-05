export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img src="lostandfoundlogo.png" alt="Campus Lost &amp; Found logo" className="brand-logo" />
        <div className="sidebar-brand-text">
          <span className="sidebar-brand-name">Campus Lost &amp; Found</span>
          <span className="sidebar-brand-sub">Management System</span>
        </div>
      </div>
    
      <nav className="sidebar-nav">
        <ul>
          <li>
            <a href="#dashboard-section" className="sidebar-link active">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="9"></rect>
                <rect x="14" y="3" width="7" height="5"></rect>
                <rect x="14" y="12" width="7" height="9"></rect>
                <rect x="3" y="16" width="7" height="5"></rect>
              </svg>
              Dashboard
            </a>
          </li>
          <li>
            <a href="#add-report-section" id="nav-add-report-link" className="sidebar-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                strokeLinejoin="round">
                <circle cx="12" cy="12" r="9"></circle>
                <line x1="12" y1="8" x2="12" y2="16"></line>
                <line x1="8" y1="12" x2="16" y2="12"></line>
              </svg>
              Add Report
            </a>
          </li>
          <li>
            <a href="#reports-section" className="sidebar-link" id="nav-browse-items-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                strokeLinejoin="round">
                <line x1="8" y1="6" x2="21" y2="6"></line>
                <line x1="8" y1="12" x2="21" y2="12"></line>
                <line x1="8" y1="18" x2="21" y2="18"></line>
                <line x1="3" y1="6" x2="3.01" y2="6"></line>
                <line x1="3" y1="12" x2="3.01" y2="12"></line>
                <line x1="3" y1="18" x2="3.01" y2="18"></line>
              </svg>
              Browse Items
            </a>
          </li>
          <li id="my-reports-nav-item" className="hidden">
            <a href="#my-reports-section" className="sidebar-link" id="nav-my-reports-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="8" y1="13" x2="16" y2="13"></line>
                <line x1="8" y1="17" x2="16" y2="17"></line>
              </svg>
              My Reports
            </a>
          </li>
          <li>
            <a href="#categories-section" className="sidebar-link" id="nav-categories-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                strokeLinejoin="round">
                <path 
                  d="M20.59 13.41L11 3.83A2 2 0 0 0 9.59 3.24H4a1 1 0 0 0-1 1v5.59a2 2 0 0 0 .59 1.41l9.58 9.59a2 2 0 0 0 2.83 0l4.59-4.59a2 2 0 0 0 0-2.83z">
                </path>
                <line x1="7" y1="7" x2="7.01" y2="7"></line>
              </svg>
              Categories
            </a>
          </li>
        </ul>
      </nav>
    
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-user-avatar" id="sidebar-user-avatar">A</div>
          <div className="sidebar-user-text">
            <span className="sidebar-user-name" id="sidebar-user-name">Admin</span>
            <span className="sidebar-user-role" id="sidebar-user-role">Admin</span>
          </div>
        </div>
        <button type="button" id="logout-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
          </svg>
          Logout
        </button>
      </div>
    </aside>
  );
}
