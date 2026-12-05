export default function LoginScreen() {
  return (
    <div id="login-screen">
      <div className="login-panel">
        <div className="login-brand-row">
          <img src="lostandfoundlogo.png" alt="Campus Lost &amp; Found logo" className="brand-logo" />
          <div className="login-brand-text">
            <span className="login-brand-name">Campus Lost &amp; Found</span>
            <span className="login-brand-sub">Management System</span>
          </div>
        </div>
        <h1 id="login-heading">Campus Portal Sign In</h1>
        <p className="login-subtitle" id="login-subtitle">Sign in using your campus credentials</p>
    
        <form id="login-form">
          <div id="login-error" role="alert">Invalid email or password.</div>
          <div id="login-notice" role="status" className="hidden"></div>
    
          <div className="login-role-toggle" id="login-role-toggle" role="tablist" aria-label="Select account type">
            <button type="button" className="login-role-tab active" id="student-login-tab" data-login-role="student"
              role="tab" aria-selected="true">Student</button>
            <button type="button" className="login-role-tab" id="admin-login-tab" data-login-role="admin" role="tab"
              aria-selected="false">Admin</button>
          </div>
    
          <div className="field-group hidden" id="registration-name-field">
            <label htmlFor="registration-name">Full Name</label>
            <input type="text" id="registration-name" autoComplete="name" placeholder="Enter your full name" maxLength={120} disabled />
          </div>

          <div className="field-group" id="login-email-field">
            <label htmlFor="login-username">Email Address</label>
            <input type="email" id="login-username" name="login-username" autoComplete="username"
              placeholder="Enter Student Email" required />
          </div>
    
          <div className="field-group">
            <label htmlFor="login-password">Password</label>
            <div className="password-field-wrap">
              <input type="password" id="login-password" name="login-password" autoComplete="current-password"
                placeholder="Enter your password" required />
              <button type="button" id="toggle-password-btn" aria-label="Show password" aria-pressed="false">
                <svg id="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                <svg id="eye-off-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" className="hidden">
                  <path 
                    d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a18.7 18.7 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 7 11 7a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24">
                  </path>
                  <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
              </button>
            </div>
            <div className="forgot-password-row" id="forgot-password-row">
              <a href="#" id="forgot-password-link">Forgot Password?</a>
            </div>
          </div>

          <div className="field-group hidden" id="confirmation-field">
            <label htmlFor="registration-confirm-password">Confirm Password</label>
            <input type="password" id="registration-confirm-password" autoComplete="new-password" placeholder="Confirm your password" disabled />
          </div>

          <button type="submit" className="btn-primary" id="login-submit-btn" disabled>Sign In</button>
          <div className="login-register-row" id="login-register-row">
            <span id="registration-prompt">New student?</span>{' '}
            <button type="button" className="login-text-action" id="registration-toggle-btn" disabled>Create an account</button>
          </div>
        </form>
      </div>
    </div>
  );
}
