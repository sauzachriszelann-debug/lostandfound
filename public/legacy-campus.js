
    // ---------------------------------------------------------
    // 0. SUPABASE AUTHENTICATION / REGISTRATION / LOGOUT
    // ---------------------------------------------------------
    const authClient = window.campusSupabase;
    let currentAccount = null;
    let loginMode = 'signin';
    let authBusy = true;
    const RECOVERY_KEY = 'campusPasswordRecovery';

    // Never trust the prototype's editable session flags as authentication.
    ['campusLostAndFoundLoggedIn', 'campusLostAndFoundRole', 'campusLostAndFoundUsername'].forEach(function (key) {
      sessionStorage.removeItem(key);
    });

    const loginScreen = document.getElementById('login-screen');
    const appContainer = document.getElementById('app-container');
    const loginForm = document.getElementById('login-form');
    const loginError = document.getElementById('login-error');
    const loginUsernameInput = document.getElementById('login-username');
    const loginPasswordInput = document.getElementById('login-password');
    const logoutBtn = document.getElementById('logout-btn');
    const sidebarUserAvatar = document.getElementById('sidebar-user-avatar');
    const sidebarUserName = document.getElementById('sidebar-user-name');
    const sidebarUserRole = document.getElementById('sidebar-user-role');
    const togglePasswordBtn = document.getElementById('toggle-password-btn');
    const eyeIcon = document.getElementById('eye-icon');
    const eyeOffIcon = document.getElementById('eye-off-icon');
    const forgotPasswordLink = document.getElementById('forgot-password-link');
    const loginRoleTabs = document.querySelectorAll('.login-role-tab');
    const loginNotice = document.getElementById('login-notice');
    const loginSubmitBtn = document.getElementById('login-submit-btn');
    const registrationToggleBtn = document.getElementById('registration-toggle-btn');
    const registrationName = document.getElementById('registration-name');
    const confirmationPassword = document.getElementById('registration-confirm-password');

    function showApp() {
      loginScreen.classList.add('hidden');
      appContainer.classList.remove('hidden');
      window.setTimeout(function () {
        applyRoleNavigation();
      }, 0);
    }

    function updateUserRoleDisplay(role) {
      const displayRole = role === 'student' ? 'Student' : 'Admin';
      sidebarUserAvatar.textContent = displayRole.charAt(0);
      sidebarUserName.textContent = displayRole;
      sidebarUserRole.textContent = displayRole;
    }

    function getCurrentRole() {
      return currentAccount ? currentAccount.role : null;
    }

    function isAdminUser() {
      return getCurrentRole() === 'admin';
    }

    function canEditReport(report) {
      if (!report) {
        return false;
      }

      return isAdminUser() || (
        getCurrentRole() === 'student' &&
        report.ownerId === currentAccount.id
      );
    }

    function showLoginScreen() {
      appContainer.classList.add('hidden');
      loginScreen.classList.remove('hidden');
    }

    function showLoginError(message) {
      loginNotice.classList.add('hidden');
      loginError.textContent = message || 'Invalid email or password.';
      loginError.classList.add('visible');
    }

    function hideLoginError() {
      loginError.classList.remove('visible');
    }

    function showLoginNotice(message) {
      hideLoginError();
      loginNotice.textContent = message;
      loginNotice.classList.remove('hidden');
    }

    function setLoginRoleTab(role) {
      loginRoleTabs.forEach(function (tab) {
        const isActive = tab.getAttribute('data-login-role') === role;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
      });

      loginUsernameInput.placeholder = role === 'admin' ? 'Enter Admin Email' : 'Enter Student Email';
      document.getElementById('login-register-row').classList.toggle('hidden', loginMode === 'signin' && role === 'admin');
    }

    function getSelectedLoginRole() {
      const activeTab = document.querySelector('.login-role-tab.active');
      return activeTab ? activeTab.getAttribute('data-login-role') : 'student';
    }

    loginRoleTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        if (authBusy || loginMode !== 'signin') return;
        setLoginRoleTab(tab.getAttribute('data-login-role'));
        hideLoginError();
        loginNotice.classList.add('hidden');
        loginUsernameInput.focus();
      });
    });

    function setAuthBusy(busy) {
      authBusy = busy;
      loginSubmitBtn.disabled = busy;
      registrationToggleBtn.disabled = busy;
      loginRoleTabs.forEach(function (tab) { tab.disabled = busy; });
      loginSubmitBtn.textContent = busy ? 'Please wait...' : loginMode === 'signup' ? 'Create Account' : loginMode === 'recovery' ? 'Update Password' : 'Sign In';
    }

    function resetPasswordVisibility() {
      loginPasswordInput.type = 'password';
      eyeIcon.classList.remove('hidden');
      eyeOffIcon.classList.add('hidden');
      togglePasswordBtn.setAttribute('aria-pressed', 'false');
      togglePasswordBtn.setAttribute('aria-label', 'Show password');
    }

    function setLoginMode(mode) {
      loginMode = mode;
      const signingUp = mode === 'signup';
      const recovering = mode === 'recovery';
      document.getElementById('login-heading').textContent = signingUp ? 'Create Student Account' : recovering ? 'Reset Password' : 'Campus Portal Sign In';
      document.getElementById('login-subtitle').textContent = signingUp ? 'Register using your campus email' : recovering ? 'Enter a new password for your account' : 'Sign in using your campus credentials';
      document.getElementById('login-role-toggle').classList.toggle('hidden', mode !== 'signin');
      document.getElementById('registration-name-field').classList.toggle('hidden', !signingUp);
      registrationName.disabled = !signingUp;
      registrationName.required = signingUp;
      document.getElementById('login-email-field').classList.toggle('hidden', recovering);
      loginUsernameInput.disabled = recovering;
      document.getElementById('confirmation-field').classList.toggle('hidden', mode === 'signin');
      confirmationPassword.disabled = mode === 'signin';
      confirmationPassword.required = mode !== 'signin';
      loginPasswordInput.minLength = mode === 'signin' ? 0 : 8;
      loginPasswordInput.autocomplete = mode === 'signin' ? 'current-password' : 'new-password';
      document.getElementById('forgot-password-row').classList.toggle('hidden', mode !== 'signin');
      document.getElementById('registration-prompt').textContent = mode === 'signin' ? 'New student?' : '';
      registrationToggleBtn.textContent = mode === 'signin' ? 'Create an account' : 'Back to sign in';
      loginPasswordInput.value = '';
      confirmationPassword.value = '';
      registrationName.value = '';
      resetPasswordVisibility();
      hideLoginError();
      loginNotice.classList.add('hidden');
      if (mode !== 'signin') setLoginRoleTab('student');
      else setLoginRoleTab(getSelectedLoginRole());
      setAuthBusy(authBusy);
    }

    // Show/Hide Password toggle: flips the input's type between
    // 'password' and 'text' and swaps which eye icon is visible.
    togglePasswordBtn.addEventListener('click', function () {
      const isCurrentlyHidden = loginPasswordInput.type === 'password';

      loginPasswordInput.type = isCurrentlyHidden ? 'text' : 'password';
      eyeIcon.classList.toggle('hidden', isCurrentlyHidden);
      eyeOffIcon.classList.toggle('hidden', !isCurrentlyHidden);
      togglePasswordBtn.setAttribute('aria-pressed', String(isCurrentlyHidden));
      togglePasswordBtn.setAttribute('aria-label', isCurrentlyHidden ? 'Hide password' : 'Show password');
    });

    forgotPasswordLink.addEventListener('click', async function (event) {
      event.preventDefault();
      if (!authClient || authBusy) return;
      const email = loginUsernameInput.value.trim();
      if (!email || !loginUsernameInput.checkValidity()) {
        showLoginError('Enter your email address first to reset your password.');
        loginUsernameInput.focus();
        return;
      }
      setAuthBusy(true);
      try {
        const { error } = await authClient.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/' });
        if (error) throw error;
        showLoginNotice('If the email is registered, a password reset link will be sent to it.');
      } catch (error) {
        showLoginError(error.message || 'Unable to send the reset link. Please try again.');
      } finally {
        setAuthBusy(false);
      }
    });

    async function loadAccount(user) {
      const { data, error } = await authClient.from('profiles').select('id, full_name, role').eq('id', user.id).single();
      if (error || !data || data.id !== user.id || !['admin', 'student'].includes(data.role)) {
        throw new Error('Unable to verify your account role. Please contact your administrator.');
      }
      return { id: data.id, role: data.role, fullName: data.full_name, email: user.email };
    }

    async function finishLogin(account) {
      currentAccount = account;
      await loadDatabaseData(account);
      if (currentAccount !== account) return;
      hideLoginError();
      loginNotice.classList.add('hidden');
      loginForm.reset();
      updateUserRoleDisplay(account.role);
      showDashboardView();
      applyRoleNavigation();
      renderDatabaseViews();
      showApp();
    }

    function clearAccount() {
      currentAccount = null;
      dataLoadVersion++;
      reports.length = 0;
      categories.length = 0;
      closeModal();
      closeCatalogModal();
      closeAddReportModal();
      reportForm.reset();
      hideFormError();
      closeCategoryModal();
      showLoginScreen();
      applyRoleNavigation();
      renderDatabaseViews();
    }

    async function signOutAccount() {
      const { error } = await authClient.auth.signOut({ scope: 'local' });
      if (error) throw error;
      sessionStorage.removeItem(RECOVERY_KEY);
      clearAccount();
      loginForm.reset();
      setLoginRoleTab('student');
      setLoginMode('signin');
    }

    registrationToggleBtn.addEventListener('click', async function () {
      if (!authClient || authBusy) return;
      if (loginMode === 'recovery') {
        setAuthBusy(true);
        try { await signOutAccount(); } catch (error) { showLoginError(error.message); }
        finally { setAuthBusy(false); }
      } else if (loginMode === 'signup') {
        setLoginMode('signin');
      } else if (getSelectedLoginRole() === 'student') {
        setLoginMode('signup');
        registrationName.focus();
      }
    });

    loginForm.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (!authClient || authBusy) return;
      const email = loginUsernameInput.value.trim().toLowerCase();
      const password = loginPasswordInput.value;
      const selectedRole = getSelectedLoginRole();
      const mode = loginMode;
      hideLoginError();
      loginNotice.classList.add('hidden');

      if (mode !== 'signin' && (password.length < 8 || password !== confirmationPassword.value)) {
        showLoginError('Use at least 8 characters and make sure both passwords match.');
        return;
      }

      setAuthBusy(true);
      try {
        if (mode === 'signup') {
          const fullName = registrationName.value.trim();
          if (!fullName) throw new Error('Enter your full name.');
          const { data, error } = await authClient.auth.signUp({ email, password, options: { data: { full_name: fullName }, emailRedirectTo: window.location.origin + '/' } });
          if (error) throw error;
          if (data.session) await signOutAccount();
          setLoginMode('signin');
          showLoginNotice(data.session ? 'Account created. Sign in using your email and password.' : 'Check your email to confirm your student account, then sign in.');
        } else if (mode === 'recovery') {
          const { error } = await authClient.auth.updateUser({ password });
          if (error) throw error;
          await signOutAccount();
          showLoginNotice('Password updated. Sign in with your new password.');
        } else {
          const { data, error } = await authClient.auth.signInWithPassword({ email, password });
          if (error) throw error;
          if (!data.user) throw new Error('Unable to verify your account.');
          try {
            const account = await loadAccount(data.user);
            if (account.role !== selectedRole) throw new Error('This account cannot sign in using the selected role. Choose the correct tab.');
            await finishLogin(account);
          } catch (error) {
            await authClient.auth.signOut({ scope: 'local' });
            clearAccount();
            throw error;
          }
        }
      } catch (error) {
        showLoginError(error.message || 'Unable to authenticate. Please try again.');
      } finally {
        setAuthBusy(false);
      }
    });

    logoutBtn.addEventListener('click', async function () {
      if (!authClient || authBusy) return;
      setAuthBusy(true);
      try {
        await signOutAccount();
      } catch (error) {
        alert(error.message || 'Unable to sign out. Please try again.');
      } finally {
        setAuthBusy(false);
      }
    });

    function showPasswordRecovery() {
      sessionStorage.setItem(RECOVERY_KEY, 'true');
      clearAccount();
      setLoginMode('recovery');
    }

    async function initializeAuth() {
      if (!authClient) {
        showLoginError('Supabase is not configured. Please contact your administrator.');
        return;
      }
      authClient.auth.onAuthStateChange(function (event, session) {
        // Do not call another Auth API while the Supabase event lock is held.
        if (event === 'SIGNED_OUT') {
          sessionStorage.removeItem(RECOVERY_KEY);
          clearAccount();
          if (loginMode === 'recovery') setLoginMode('signin');
        } else if (event === 'PASSWORD_RECOVERY') {
          showPasswordRecovery();
        } else if (event === 'SIGNED_IN' && currentAccount && session?.user?.id !== currentAccount.id) {
          clearAccount();
          showLoginNotice('Account changed in another tab. Please sign in again.');
        }
      });

      try {
        const { data, error } = await authClient.auth.getSession();
        if (error) throw error;
        if (data.session) {
          const { data: verified, error: userError } = await authClient.auth.getUser();
          if (userError || !verified.user) throw userError || new Error('Session expired. Please sign in again.');
          if (window.campusRecoveryRequested || sessionStorage.getItem(RECOVERY_KEY) === 'true') {
            showPasswordRecovery();
          } else {
            await finishLogin(await loadAccount(verified.user));
          }
        } else {
          sessionStorage.removeItem(RECOVERY_KEY);
        }
      } catch (error) {
        clearAccount();
        showLoginError(error.message || 'Could not restore your session. Please sign in again.');
      } finally {
        setAuthBusy(false);
      }
    }

    // ---------------------------------------------------------
    // 1. SUPABASE DATA STORAGE
    // ---------------------------------------------------------
    // These arrays are a view cache populated only after authentication.
    const reports = [];
    const categories = [];
    const defaultCategoryOrder = ['electronics', 'clothing', 'bags', 'keys', 'documents', 'accessories', 'other'];
    const REPORT_COLUMNS = 'id, owner_id, category_id, item_name, report_type, status, location, report_date, contact, description, created_at, updated_at';
    const CATEGORY_COLUMNS = 'id, name, icon, theme, description, created_at';
    let dataLoadVersion = 0;
    let databaseBusy = false;
    let activeCategoryEditId = null;
    let activeCategorySearch = '';

    function mapReport(row) {
      return {
        id: row.id, ownerId: row.owner_id, category: row.category_id,
        itemName: row.item_name, reportType: row.report_type,
        type: row.status === 'claimed' ? 'claimed' : row.report_type,
        status: row.status, location: row.location, date: row.report_date,
        contact: row.contact, description: row.description || '', createdAt: row.created_at
      };
    }

    function sortCategories() {
      categories.sort(function (a, b) {
        const aIndex = defaultCategoryOrder.indexOf(a.id);
        const bIndex = defaultCategoryOrder.indexOf(b.id);
        return (aIndex < 0 ? Infinity : aIndex) - (bIndex < 0 ? Infinity : bIndex) ||
          a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id);
      });
    }

    function updateReportCache(row) {
      const report = mapReport(row);
      const index = reports.findIndex(function (item) { return item.id === report.id; });
      if (index === -1) reports.push(report);
      else reports[index] = report;
      reports.sort(function (a, b) { return a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id); });
      return report;
    }

    function updateCategoryCache(row) {
      const index = categories.findIndex(function (item) { return item.id === row.id; });
      if (index === -1) categories.push(row);
      else categories[index] = row;
      sortCategories();
    }

    async function readAllRows(table, columns) {
      const rows = [];
      const pageSize = 500;
      for (let offset = 0; ; offset += pageSize) {
        const { data, error } = await authClient.from(table).select(columns)
          .order('created_at', { ascending: true }).order('id', { ascending: true })
          .range(offset, offset + pageSize - 1);
        if (error) throw error;
        rows.push(...data);
        if (data.length < pageSize) return rows;
      }
    }

    async function loadDatabaseData(account) {
      const version = ++dataLoadVersion;
      const [reportRows, categoryRows] = await Promise.all([
        readAllRows('reports', REPORT_COLUMNS), readAllRows('categories', CATEGORY_COLUMNS)
      ]);
      if (currentAccount !== account || version !== dataLoadVersion) return false;
      reports.splice(0, reports.length, ...reportRows.map(mapReport));
      categories.splice(0, categories.length, ...categoryRows);
      sortCategories();
      return true;
    }

    function renderDatabaseViews() {
      updateCategoryOptions();
      renderCategories();
      renderReports();
      renderMyReports();
      updateDashboard();
      if (!categoriesSection.classList.contains('hidden')) {
        headerSearchClearBtn.classList.toggle('hidden', !activeCategorySearch);
      }
    }

    async function refreshDatabaseViews() {
      if (!currentAccount || databaseBusy || appContainer.classList.contains('hidden')) return;
      const account = currentAccount;
      try {
        if (await loadDatabaseData(account)) renderDatabaseViews();
      } catch (error) {
        if (currentAccount === account) alert(databaseErrorMessage(error));
      }
    }

    function databaseErrorMessage(error) {
      if (error.code === '42501' || error.code === 'PGRST116') return 'This record is unavailable or you do not have permission to change it.';
      if (error.code === '23503' || error.code === '23001') return 'A related record is missing or still in use. Refresh and try again.';
      if (error.code === '23505') return 'A record with this ID already exists. Please refresh and try again.';
      if (error.code === '23514') return 'Please check the required fields and try again.';
      return 'Unable to complete the database request. Please check your connection and try again.';
    }

    async function runDatabaseMutation(control, request, onSuccess, onError = function (message) { alert(message); }) {
      if (!currentAccount || databaseBusy) return;
      const account = currentAccount;
      databaseBusy = true;
      dataLoadVersion++;
      if (control) control.disabled = true;
      try {
        const { data, error } = await request();
        if (error) throw error;
        if (currentAccount === account) onSuccess(data);
      } catch (error) {
        if (currentAccount === account) onError(databaseErrorMessage(error));
      } finally {
        databaseBusy = false;
        if (control === detailsClaimBtn) control.disabled = !isAdminUser();
        else if (control === detailsEditBtn) control.disabled = !canEditReport(reports.find(function (item) { return item.id === activeDetailsReportId; }));
        else if (control) control.disabled = false;
      }
    }

    function toCategoryId(name) {
      return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'category';
    }

    function getCategoryName(categoryId) {
      const category = categories.find(function (item) { return item.id === categoryId; });
      return category ? category.name : categoryId;
    }

    function updateCategoryOptions() {
      const itemCategorySelect = document.getElementById('item-category');
      const filterCategorySelect = document.getElementById('filter-category');
      const selectedItem = itemCategorySelect.value;
      const selectedFilter = filterCategorySelect.value;

      itemCategorySelect.innerHTML = '<option value="">Select a category</option>';
      filterCategorySelect.innerHTML = '<option value="all">All Categories</option>';

      categories.forEach(function (category) {
        itemCategorySelect.innerHTML += '<option value="' + escapeAttribute(category.id) + '">' + escapeHtml(category.name) + '</option>';
        filterCategorySelect.innerHTML += '<option value="' + escapeAttribute(category.id) + '">' + escapeHtml(category.name) + '</option>';
      });
      if (categories.some(function (category) { return category.id === selectedItem; })) itemCategorySelect.value = selectedItem;
      filterCategorySelect.value = categories.some(function (category) { return category.id === selectedFilter; }) ? selectedFilter : 'all';
      if (activeCategoryFilter !== 'all' && !categories.some(function (category) { return category.id === activeCategoryFilter; })) activeCategoryFilter = 'all';
    }

    // ---------------------------------------------------------
    // Element references
    // ---------------------------------------------------------
    const reportForm = document.getElementById('report-form');
    const formErrorMessage = document.getElementById('form-error-message');
    const reportsList = document.getElementById('reports-list');
    const recentReportsList = document.getElementById('recent-reports-list');
    const recentReportsHeading = document.getElementById('recent-reports-heading');
    const headerSearchInput = document.getElementById('header-search-input');
    const headerSearchClearBtn = document.getElementById('header-search-clear-btn');
    const catalogModal = document.getElementById('catalog-modal');
    const catalogCloseBtn = document.getElementById('catalog-close-btn');
    const navBrowseItemsLink = document.getElementById('nav-browse-items-link');
    const navCategoriesLink = document.getElementById('nav-categories-link');
    const viewAllReportsBtn = document.getElementById('view-all-reports-btn');
    const topHeaderTitle = document.querySelector('.top-header h1');
    const dashboardSection = document.getElementById('dashboard-section');
    const reportsSection = document.getElementById('reports-section');
    const myReportsSection = document.getElementById('my-reports-section');
    const myReportsList = document.getElementById('my-reports-list');
    const categoriesSection = document.getElementById('categories-section');
    const categoriesGrid = document.getElementById('categories-grid');
    const myReportsNavItem = document.getElementById('my-reports-nav-item');
    const navMyReportsLink = document.getElementById('nav-my-reports-link');
    const addCategoryBtn = document.getElementById('add-category-btn');
    const categoryModal = document.getElementById('category-modal');
    const categoryModalTitle = document.getElementById('category-modal-title');
    const categoryModalCloseBtn = document.getElementById('category-modal-close-btn');
    const categoryForm = document.getElementById('category-form');
    const categoryNameInput = document.getElementById('category-name-input');
    const categoryIconInput = document.getElementById('category-icon-input');
    const categoryThemeInput = document.getElementById('category-theme-input');
    const categoryDescriptionInput = document.getElementById('category-description-input');
    const cancelCategoryBtn = document.getElementById('cancel-category-btn');
    const detailsModal = document.getElementById('details-modal');
    const detailsModalTitle = document.getElementById('details-modal-title');
    const detailsStatusBadge = document.getElementById('details-status-badge');
    const detailsCategory = document.getElementById('details-category');
    const detailsLocation = document.getElementById('details-location');
    const detailsDate = document.getElementById('details-date');
    const detailsContact = document.getElementById('details-contact');
    const detailsDescription = document.getElementById('details-description');
    const detailsCloseBtn = document.getElementById('details-close-btn');
    const detailsClaimBtn = document.getElementById('details-claim-btn');
    const detailsEditBtn = document.getElementById('details-edit-btn');
    const detailsFooterCloseBtn = document.getElementById('details-footer-close-btn');
    let activeDetailsReportId = null;
    let detailsEditMode = false;

    const totalCountEl = document.getElementById('total-count');
    const lostCountEl = document.getElementById('lost-count');
    const foundCountEl = document.getElementById('found-count');

    // ---------------------------------------------------------
    // 1b. ADD REPORT MODAL
    // ---------------------------------------------------------
    // "Add Report" now opens the form as an overlay instead of
    // sitting permanently in the page. This only controls when the
    // modal is shown/hidden — it doesn't touch how the form itself
    // validates or saves data.
    const addReportSection = document.getElementById('add-report-section');
    const navAddReportLink = document.getElementById('nav-add-report-link');
    const closeAddReportBtn = document.getElementById('close-add-report-btn');

    function openAddReportModal() {
      if (!currentAccount || databaseBusy) return;
      addReportSection.classList.remove('hidden');
      refreshDatabaseViews();
    }

    function closeAddReportModal() {
      addReportSection.classList.add('hidden');
    }

    navAddReportLink.addEventListener('click', function (event) {
      event.preventDefault();
      openAddReportModal();
    });

    closeAddReportBtn.addEventListener('click', closeAddReportModal);

    // Clicking the dark overlay itself (not the modal card) closes it
    addReportSection.addEventListener('click', function (event) {
      if (event.target === addReportSection) {
        closeAddReportModal();
      }
    });

    // ---------------------------------------------------------
    // 2. FORM HANDLING
    // ---------------------------------------------------------
    reportForm.addEventListener('submit', async function (event) {
      // Stop the browser from reloading the page on submit
      event.preventDefault();

      if (!currentAccount || databaseBusy) return;

      // Read the current values from each field
      const itemName = document.getElementById('item-name').value.trim();
      const reportTypeInput = reportForm.querySelector('input[name="report-type"]:checked');
      const reportType = reportTypeInput ? reportTypeInput.value : '';
      const category = document.getElementById('item-category').value;
      const location = document.getElementById('item-location').value.trim();
      const date = document.getElementById('item-date').value;
      const description = document.getElementById('item-description').value.trim();
      const contact = document.getElementById('item-contact').value.trim();

      // Validate required fields. All fields except description are required.
      if (!itemName || !reportType || !category || !location || !date || !contact) {
        showFormError('Please fill in all required fields before submitting.');
        return;
      }

      // Validation passed — clear any previous error message
      hideFormError();

      // The database generates the UUID and timestamps and validates ownership.
      const newReport = {
        owner_id: currentAccount.id,
        item_name: itemName,
        report_type: reportType,
        category_id: category,
        location: location,
        report_date: date,
        description: description,
        contact: contact
      };
      await runDatabaseMutation(document.getElementById('submit-report-btn'),
        function () { return authClient.from('reports').insert(newReport).select(REPORT_COLUMNS).single(); },
        function (row) {
          updateReportCache(row);
          reportForm.reset();
          closeAddReportModal();
          renderDatabaseViews();
        }, showFormError);
    });

    function showFormError(message) {
      formErrorMessage.textContent = message;
      formErrorMessage.classList.add('visible');
    }

    function hideFormError() {
      formErrorMessage.textContent = '';
      formErrorMessage.classList.remove('visible');
    }

    // ---------------------------------------------------------
    // 3. RENDERING THE REPORTS LIST
    // ---------------------------------------------------------
    // Tracks the keyword currently applied via the Apply Filters
    // button. Empty string means "no filter — show everything".
    let activeKeyword = '';
    let activeHeaderSearch = '';

    // Tracks the Report Type currently applied via the Apply
    // Filters button. 'all' means "no type restriction".
    let activeTypeFilter = 'all';

    // Tracks the Category currently applied via the Apply Filters
    // button. 'all' means "no category restriction".
    let activeCategoryFilter = 'all';

    // Tracks the Location text currently applied via the Apply
    // Filters button. Empty string means "no location restriction".
    let activeLocationFilter = '';

    // Returns the reports that should currently be visible, based
    // on activeKeyword, activeTypeFilter, activeCategoryFilter, and
    // activeLocationFilter. This never changes the original
    // `reports` array — it only reads from it and returns a new
    // filtered array.
    function getFilteredReports() {
      return reports.filter(function (report) {
        // Report Type check: skip reports that don't match the
        // selected type, unless "all" is selected.
        const typeMatches = activeTypeFilter === 'all' || report.type === activeTypeFilter;
        if (!typeMatches) {
          return false;
        }

        // Category check: skip reports that don't match the
        // selected category, unless "all" is selected.
        const categoryMatches = activeCategoryFilter === 'all' || report.category === activeCategoryFilter;
        if (!categoryMatches) {
          return false;
        }

        // Location check: skip reports whose location doesn't
        // contain the filter text, unless no location filter is set.
        // Case-insensitive, same approach as the keyword search.
        if (activeLocationFilter) {
          const locationFilterLower = activeLocationFilter.toLowerCase();
          const locationMatches = report.location.toLowerCase().includes(locationFilterLower);
          if (!locationMatches) {
            return false;
          }
        }

        // Keyword check: skip reports whose name/description don't
        // contain the keyword, unless no keyword is set.
        if (!activeKeyword) {
          return true;
        }
        const keyword = activeKeyword.toLowerCase();
        const nameMatch = report.itemName.toLowerCase().includes(keyword);
        const descriptionMatch = report.description.toLowerCase().includes(keyword);
        return nameMatch || descriptionMatch;
      });
    }

    function createReportCard(report) {
      const card = document.createElement('div');
      card.className = 'report-card ' + report.type;
      // Store the report's id on the card element itself so the
      // delete button (or any future button) can find it later.
      card.setAttribute('data-id', report.id);

      card.innerHTML =
        '<div class="report-card-top">' +
        '<h3>' + escapeHtml(report.itemName) + '</h3>' +
        '<span class="report-badge ' + report.type + '">' + report.type + '</span>' +
        '</div>' +
        '<p class="report-meta">' +
        '<span>Category: ' + escapeHtml(getCategoryName(report.category)) + '</span>' +
        '<span>Location: ' + escapeHtml(report.location) + '</span>' +
        '<span>Date: ' + escapeHtml(report.date) + '</span>' +
        '</p>' +
        (report.description ? '<p class="report-description">' + escapeHtml(report.description) + '</p>' : '') +
        '<p class="report-contact">Contact: ' + escapeHtml(report.contact) + '</p>' +
        '<div class="report-card-actions">' +
        '<button type="button" class="btn-view-details" data-id="' + report.id + '">View Details</button>' +
        (isAdminUser() ? '<button type="button" class="btn-delete" data-id="' + report.id + '" aria-label="Delete report" title="Delete report">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<polyline points="3 6 5 6 21 6"></polyline>' +
          '<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>' +
          '<path d="M10 11v6"></path>' +
          '<path d="M14 11v6"></path>' +
          '<path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>' +
          '</svg>' +
          '</button>' : '') +
        '</div>';

      return card;
    }

    function renderReportCards(container, reportItems, emptyMessage) {
      container.innerHTML = '';

      if (reportItems.length === 0) {
        container.innerHTML = '<div class="placeholder-note">' + emptyMessage + '</div>';
        return;
      }

      reportItems.forEach(function (report) {
        container.appendChild(createReportCard(report));
      });
    }

    function getHeaderSearchResults() {
      const query = activeHeaderSearch.toLowerCase();

      return reports.filter(function (report) {
        const titleMatch = report.itemName.toLowerCase().includes(query);
        const categoryMatch = getCategoryName(report.category).toLowerCase().includes(query);
        const locationMatch = report.location.toLowerCase().includes(query);
        const descriptionMatch = report.description.toLowerCase().includes(query);
        return titleMatch || categoryMatch || locationMatch || descriptionMatch;
      });
    }

    function renderReports() {
      const recentReports = activeHeaderSearch
        ? getHeaderSearchResults()
        : reports.slice(-4).reverse();

      recentReportsHeading.textContent = activeHeaderSearch
        ? 'Search Results for "' + activeHeaderSearch + '"'
        : 'Recent Reports';

      headerSearchClearBtn.classList.toggle('hidden', !activeHeaderSearch);

      renderReportCards(
        recentReportsList,
        recentReports,
        activeHeaderSearch
          ? 'No reports found matching your search.'
          : 'No reports yet. Once the form is connected, submitted items will be listed here as cards.'
      );

      if (reports.length === 0) {
        renderReportCards(
          reportsList,
          [],
          'No reports yet. Once the form is connected, submitted items will be listed here as cards.'
        );
        return;
      }

      renderReportCards(
        reportsList,
        getFilteredReports(),
        'No matching reports found.'
      );
    }

    function getMyReports() {
      if (getCurrentRole() !== 'student') return [];
      return reports.filter(function (report) {
        return report.ownerId === currentAccount.id;
      });
    }

    function renderMyReports() {
      renderReportCards(
        myReportsList,
        getMyReports(),
        'No reports submitted yet.'
      );
    }

    function renderCategories() {
      const keyword = activeCategorySearch.toLowerCase();
      const visibleCategories = categories.filter(function (category) {
        return !keyword || category.name.toLowerCase().includes(keyword);
      });

      categoriesGrid.innerHTML = '';
      headerSearchClearBtn.classList.toggle('hidden', !activeCategorySearch);

      if (visibleCategories.length === 0) {
        categoriesGrid.innerHTML = '<div class="placeholder-note">No categories found.</div>';
        return;
      }

      visibleCategories.forEach(function (category) {
        const itemCount = reports.filter(function (report) { return report.category === category.id; }).length;
        const card = document.createElement('div');
        card.className = 'category-card ' + category.theme;
        card.setAttribute('data-id', category.id);

        card.innerHTML =
          '<div class="category-card-header">' +
          '<div class="category-title">' +
          '<span class="category-icon">' + escapeHtml(category.icon) + '</span>' +
          '<h3>' + escapeHtml(category.name) + '</h3>' +
          '</div>' +
          '<span class="category-count-pill">' + itemCount + (itemCount === 1 ? ' Item' : ' Items') + '</span>' +
          '</div>' +
          '<p class="category-description">' + escapeHtml(category.description) + '</p>' +
          '<div class="category-card-actions">' +
          '<button type="button" class="category-action-btn edit" data-id="' + escapeAttribute(category.id) + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M12 20h9"></path>' +
          '<path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path>' +
          '</svg>' +
          'Edit</button>' +
          '<button type="button" class="category-action-btn delete" data-id="' + escapeAttribute(category.id) + '" aria-label="Delete category">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<polyline points="3 6 5 6 21 6"></polyline>' +
          '<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>' +
          '<path d="M10 11v6"></path>' +
          '<path d="M14 11v6"></path>' +
          '</svg>' +
          '</button>' +
          '</div>';

        categoriesGrid.appendChild(card);
      });
    }

    // Small helper to avoid inserting raw user text as HTML
    function escapeHtml(value) {
      const div = document.createElement('div');
      div.textContent = value;
      return div.innerHTML;
    }

    function escapeAttribute(value) {
      return escapeHtml(value).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function showDashboardView() {
      dashboardSection.classList.remove('hidden');
      reportsSection.classList.remove('hidden');
      myReportsSection.classList.add('hidden');
      categoriesSection.classList.add('hidden');
      topHeaderTitle.textContent = 'Dashboard';
      headerSearchInput.placeholder = 'Search reports...';
      headerSearchInput.value = activeHeaderSearch;
      headerSearchClearBtn.classList.toggle('hidden', !activeHeaderSearch);
      document.querySelectorAll('.sidebar-link').forEach(function (link) {
        link.classList.remove('active');
      });
      document.querySelector('a[href="#dashboard-section"]').classList.add('active');
    }

    function applyRoleNavigation() {
      const isAdmin = isAdminUser();
      const categoriesNavItem = navCategoriesLink.closest('li');

      categoriesNavItem.classList.toggle('hidden', !isAdmin);
      categoriesNavItem.setAttribute('aria-hidden', String(!isAdmin));
      categoriesNavItem.style.display = isAdmin ? '' : 'none';

      myReportsNavItem.classList.toggle('hidden', isAdmin);
      myReportsNavItem.setAttribute('aria-hidden', String(isAdmin));
      myReportsNavItem.style.display = isAdmin ? 'none' : '';

      if (!isAdmin && !categoriesSection.classList.contains('hidden')) {
        showDashboardView();
      }

      if (isAdmin && !myReportsSection.classList.contains('hidden')) {
        showDashboardView();
      }
    }

    function showCategoriesView() {
      if (!isAdminUser()) {
        showDashboardView();
        return;
      }

      dashboardSection.classList.add('hidden');
      reportsSection.classList.add('hidden');
      myReportsSection.classList.add('hidden');
      categoriesSection.classList.remove('hidden');
      topHeaderTitle.textContent = 'Categories Management';
      headerSearchInput.placeholder = 'Search categories...';
      headerSearchInput.value = activeCategorySearch;
      renderCategories();
      document.querySelectorAll('.sidebar-link').forEach(function (link) {
        link.classList.remove('active');
      });
      navCategoriesLink.classList.add('active');
    }

    function showMyReportsView() {
      if (getCurrentRole() !== 'student') {
        showDashboardView();
        return;
      }

      dashboardSection.classList.add('hidden');
      reportsSection.classList.add('hidden');
      categoriesSection.classList.add('hidden');
      myReportsSection.classList.remove('hidden');
      topHeaderTitle.textContent = 'My Reports';
      headerSearchInput.placeholder = 'Search reports...';
      headerSearchInput.value = '';
      activeHeaderSearch = '';
      headerSearchClearBtn.classList.add('hidden');
      renderMyReports();

      document.querySelectorAll('.sidebar-link').forEach(function (link) {
        link.classList.remove('active');
      });
      navMyReportsLink.classList.add('active');
    }

    function openCategoryModal(categoryId) {
      if (!isAdminUser() || databaseBusy) {
        return;
      }

      const category = categories.find(function (item) { return item.id === categoryId; });
      activeCategoryEditId = category ? category.id : null;
      categoryModalTitle.textContent = category ? 'Edit Category' : 'Add New Category';
      categoryNameInput.value = category ? category.name : '';
      categoryIconInput.value = category ? category.icon : '💻';
      categoryThemeInput.value = category ? category.theme : 'green';
      categoryDescriptionInput.value = category ? category.description : '';
      categoryModal.classList.remove('hidden');
      categoryModal.setAttribute('aria-hidden', 'false');
      categoryNameInput.focus();
    }

    function closeCategoryModal() {
      activeCategoryEditId = null;
      categoryModal.classList.add('hidden');
      categoryModal.setAttribute('aria-hidden', 'true');
      categoryForm.reset();
    }

    async function saveCategoryFromForm() {
      if (!isAdminUser() || databaseBusy) {
        return;
      }

      const name = categoryNameInput.value.trim();
      const icon = categoryIconInput.value;
      const theme = categoryThemeInput.value;
      const description = categoryDescriptionInput.value.trim();

      if (!name || !description) {
        alert('Please enter a category name and description.');
        return;
      }

      const editedId = activeCategoryEditId;
      const payload = { name: name, icon: icon, theme: theme, description: description };
      if (!editedId) {
        let id = toCategoryId(name);
        let suffix = 2;
        while (categories.some(function (item) { return item.id === id; })) {
          id = toCategoryId(name) + '-' + suffix;
          suffix++;
        }

        payload.id = id;
      }
      await runDatabaseMutation(document.querySelector('button[form="category-form"]'), function () {
        const table = authClient.from('categories');
        const query = editedId ? table.update(payload).eq('id', editedId) : table.insert(payload);
        return query.select(CATEGORY_COLUMNS).single();
      }, function (row) {
        updateCategoryCache(row);
        renderDatabaseViews();
        closeCategoryModal();
      });
    }

    document.querySelector('a[href="#dashboard-section"]').addEventListener('click', function (event) {
      event.preventDefault();
      showDashboardView();
      refreshDatabaseViews();
    });

    navCategoriesLink.addEventListener('click', function (event) {
      event.preventDefault();
      showCategoriesView();
      refreshDatabaseViews();
    });

    navMyReportsLink.addEventListener('click', function (event) {
      event.preventDefault();
      showMyReportsView();
      refreshDatabaseViews();
    });

    addCategoryBtn.addEventListener('click', function () {
      if (!isAdminUser()) {
        return;
      }

      openCategoryModal();
    });

    categoryModalCloseBtn.addEventListener('click', closeCategoryModal);
    cancelCategoryBtn.addEventListener('click', closeCategoryModal);

    categoryModal.addEventListener('click', function (event) {
      if (event.target === categoryModal) {
        closeCategoryModal();
      }
    });

    categoryForm.addEventListener('submit', function (event) {
      event.preventDefault();
      saveCategoryFromForm();
    });

    categoriesGrid.addEventListener('click', async function (event) {
      if (!isAdminUser() || databaseBusy) {
        return;
      }

      const editButton = event.target.closest('.category-action-btn.edit');
      const deleteButton = event.target.closest('.category-action-btn.delete');
      const categoryCard = event.target.closest('.category-card');

      if (editButton) {
        openCategoryModal(editButton.getAttribute('data-id'));
        return;
      }

      if (deleteButton) {
        const categoryId = deleteButton.getAttribute('data-id');
        const linkedReports = reports.filter(function (report) { return report.category === categoryId; }).length;

        if (linkedReports > 0) {
          alert('This category is linked to active reports and cannot be deleted yet.');
          return;
        }

        const confirmed = confirm('Delete this category?');
        if (!confirmed) {
          return;
        }

        await runDatabaseMutation(deleteButton, function () {
          return authClient.from('categories').delete().eq('id', categoryId).select('id').single();
        }, function (row) {
          const index = categories.findIndex(function (category) { return category.id === row.id; });
          if (index !== -1) categories.splice(index, 1);
          renderDatabaseViews();
        });
        return;
      }

      if (categoryCard) {
        openCatalogModalForCategory(categoryCard.getAttribute('data-id'));
      }
    });

    // ---------------------------------------------------------
    // 3b. VIEW DETAILS MODAL
    // ---------------------------------------------------------
    function openModal(reportId) {
      if (!currentAccount || databaseBusy) return;
      const report = reports.find(function (item) { return item.id === reportId; });
      if (!report) {
        return;
      }

      activeDetailsReportId = reportId;
      showDetailsReadOnly(report);

      detailsModal.classList.remove('hidden');
      detailsModal.setAttribute('aria-hidden', 'false');
    }

    function showDetailsReadOnly(report) {
      detailsEditMode = false;
      detailsModalTitle.textContent = report.itemName;
      detailsStatusBadge.textContent = report.type;
      detailsStatusBadge.className = 'details-status-badge ' + report.type;
      detailsCategory.textContent = getCategoryName(report.category) || '-';
      detailsLocation.textContent = report.location || '-';
      detailsDate.textContent = report.date || '-';
      detailsContact.textContent = report.contact || '-';
      detailsDescription.textContent = report.description || 'No description provided.';
      detailsClaimBtn.textContent = report.type === 'claimed' ? 'Mark as Unclaimed' : 'Mark as Claimed';
      detailsEditBtn.textContent = 'Edit Report';
      const canClaimReport = isAdminUser();
      const canEditCurrentReport = canEditReport(report);
      detailsClaimBtn.classList.toggle('hidden', !canClaimReport);
      detailsEditBtn.classList.toggle('hidden', !canEditCurrentReport);
      detailsClaimBtn.disabled = !canClaimReport;
      detailsEditBtn.disabled = !canEditCurrentReport;
      detailsClaimBtn.setAttribute('aria-hidden', String(!canClaimReport));
      detailsEditBtn.setAttribute('aria-hidden', String(!canEditCurrentReport));
    }

    function showDetailsEditForm(report) {
      if (!canEditReport(report)) {
        return;
      }

      detailsEditMode = true;
      detailsModalTitle.innerHTML =
        '<input type="text" class="details-edit-field" id="details-edit-title" value="' + escapeAttribute(report.itemName) + '">';
      let categoryOptions = '';
      categories.forEach(function (category) {
        categoryOptions += '<option value="' + escapeAttribute(category.id) + '">' + escapeHtml(category.name) + '</option>';
      });
      detailsCategory.innerHTML =
        '<select class="details-edit-field" id="details-edit-category">' + categoryOptions + '</select>';
      detailsLocation.innerHTML =
        '<input type="text" class="details-edit-field" id="details-edit-location" value="' + escapeAttribute(report.location) + '">';
      detailsDate.innerHTML =
        '<input type="date" class="details-edit-field" id="details-edit-date" value="' + escapeAttribute(report.date) + '">';
      detailsContact.innerHTML =
        '<input type="text" class="details-edit-field" id="details-edit-contact" value="' + escapeAttribute(report.contact) + '">';
      detailsDescription.innerHTML =
        '<textarea class="details-edit-field" id="details-edit-description">' + escapeHtml(report.description || '') + '</textarea>';

      document.getElementById('details-edit-category').value = report.category;
      detailsEditBtn.textContent = 'Save Changes';
      document.getElementById('details-edit-title').focus();
    }

    async function saveDetailsChanges() {
      const report = reports.find(function (item) { return item.id === activeDetailsReportId; });
      if (databaseBusy || !detailsEditMode || !report || !canEditReport(report)) {
        return;
      }

      const editedTitle = document.getElementById('details-edit-title').value.trim();
      const editedCategory = document.getElementById('details-edit-category').value;
      const editedLocation = document.getElementById('details-edit-location').value.trim();
      const editedDate = document.getElementById('details-edit-date').value;
      const editedContact = document.getElementById('details-edit-contact').value.trim();
      const editedDescription = document.getElementById('details-edit-description').value.trim();

      if (!editedTitle || !editedCategory || !editedLocation || !editedDate || !editedContact) {
        alert('Please fill in the title, category, location, date, and contact fields before saving.');
        return;
      }

      const changes = {
        item_name: editedTitle, category_id: editedCategory, location: editedLocation,
        report_date: editedDate, contact: editedContact, description: editedDescription
      };
      await runDatabaseMutation(detailsEditBtn, function () {
        return authClient.from('reports').update(changes).eq('id', report.id).select(REPORT_COLUMNS).single();
      }, function (row) {
        const updated = updateReportCache(row);
        renderDatabaseViews();
        if (activeDetailsReportId === updated.id) showDetailsReadOnly(updated);
      });
    }

    function closeModal() {
      activeDetailsReportId = null;
      detailsEditMode = false;
      detailsModal.classList.add('hidden');
      detailsModal.setAttribute('aria-hidden', 'true');
    }

    function openCatalogModal() {
      if (!currentAccount) return;
      renderReports();
      catalogModal.classList.remove('hidden');
      catalogModal.setAttribute('aria-hidden', 'false');
      refreshDatabaseViews();
    }

    function openCatalogModalForCategory(categoryId) {
      keywordFilterInput.value = '';
      typeFilterSelect.value = 'all';
      categoryFilterSelect.value = categoryId;
      locationFilterInput.value = '';

      activeKeyword = '';
      activeTypeFilter = 'all';
      activeCategoryFilter = categoryId;
      activeLocationFilter = '';

      openCatalogModal();
    }

    function closeCatalogModal() {
      catalogModal.classList.add('hidden');
      catalogModal.setAttribute('aria-hidden', 'true');
    }

    navBrowseItemsLink.addEventListener('click', function (event) {
      event.preventDefault();
      openCatalogModal();
    });

    viewAllReportsBtn.addEventListener('click', openCatalogModal);
    catalogCloseBtn.addEventListener('click', closeCatalogModal);

    catalogModal.addEventListener('click', function (event) {
      if (event.target === catalogModal) {
        closeCatalogModal();
      }
    });

    function handleReportDetailsClick(event) {
      if (!event.target.classList.contains('btn-view-details')) {
        return;
      }

      openModal(event.target.getAttribute('data-id'));
    }

    reportsList.addEventListener('click', handleReportDetailsClick);
    recentReportsList.addEventListener('click', handleReportDetailsClick);
    myReportsList.addEventListener('click', handleReportDetailsClick);

    detailsCloseBtn.addEventListener('click', closeModal);
    detailsFooterCloseBtn.addEventListener('click', closeModal);

    detailsClaimBtn.addEventListener('click', async function () {
      if (!isAdminUser() || databaseBusy) {
        return;
      }

      const report = reports.find(function (item) { return item.id === activeDetailsReportId; });
      if (!report) {
        return;
      }

      const newStatus = report.status === 'claimed' ? 'open' : 'claimed';
      await runDatabaseMutation(detailsClaimBtn, function () {
        return authClient.from('reports').update({ status: newStatus }).eq('id', report.id)
          .eq('status', report.status).select(REPORT_COLUMNS).single();
      }, function (row) {
        const updated = updateReportCache(row);
        renderDatabaseViews();
        if (activeDetailsReportId === updated.id) showDetailsReadOnly(updated);
      });
    });

    detailsEditBtn.addEventListener('click', function () {
      const report = reports.find(function (item) { return item.id === activeDetailsReportId; });
      if (databaseBusy || !report || !canEditReport(report)) {
        return;
      }

      if (detailsEditMode) {
        saveDetailsChanges();
      } else {
        showDetailsEditForm(report);
      }
    });

    detailsModal.addEventListener('click', function (event) {
      if (event.target === detailsModal) {
        closeModal();
      }
    });

    // ---------------------------------------------------------
    // 4. KEYWORD SEARCH + REPORT TYPE + CATEGORY + LOCATION FILTERS
    // ---------------------------------------------------------
    const keywordFilterInput = document.getElementById('keyword-filter');
    const typeFilterSelect = document.getElementById('type-filter');
    const categoryFilterSelect = document.getElementById('filter-category');
    const locationFilterInput = document.getElementById('filter-location');
    const applyFiltersBtn = document.getElementById('apply-filters');
    const clearFiltersBtn = document.getElementById('clear-filter-btn');

    applyFiltersBtn.addEventListener('click', function () {
      // Save the current keyword, Report Type, Category, and
      // Location, then re-render. renderReports() reads all four
      // through getFilteredReports(), so this is the only step
      // needed to apply (or clear, if reset to blank/"all") the
      // filters.
      activeKeyword = keywordFilterInput.value.trim();
      activeTypeFilter = typeFilterSelect.value;
      activeCategoryFilter = categoryFilterSelect.value;
      activeLocationFilter = locationFilterInput.value.trim();
      renderReports();
    });

    clearFiltersBtn.addEventListener('click', function () {
      // Reset the input/select elements themselves...
      keywordFilterInput.value = '';
      typeFilterSelect.value = 'all';
      categoryFilterSelect.value = 'all';
      locationFilterInput.value = '';

      // ...and reset the active filter state to match, so
      // getFilteredReports() shows every report again.
      activeKeyword = '';
      activeTypeFilter = 'all';
      activeCategoryFilter = 'all';
      activeLocationFilter = '';

      renderReports();
    });

    headerSearchInput.addEventListener('input', function () {
      if (!categoriesSection.classList.contains('hidden')) {
        activeCategorySearch = headerSearchInput.value.trim();
        renderCategories();
      } else {
        activeHeaderSearch = headerSearchInput.value.trim();
        renderReports();
      }
    });

    headerSearchClearBtn.addEventListener('click', function () {
      headerSearchInput.value = '';
      if (!categoriesSection.classList.contains('hidden')) {
        activeCategorySearch = '';
        renderCategories();
      } else {
        activeHeaderSearch = '';
        renderReports();
      }
      headerSearchInput.focus();
    });

    // ---------------------------------------------------------
    // 5. DELETE FUNCTIONALITY
    // ---------------------------------------------------------
    // Use event delegation: one listener on the list container
    // catches clicks on any Delete button, including ones added
    // later by renderReports(). This avoids re-attaching a new
    // listener every time the list is rebuilt.
    async function handleReportDeleteClick(event) {
      if (!isAdminUser() || databaseBusy) {
        return;
      }

      // Only react to clicks on a Delete button
      const deleteButton = event.target.closest('.btn-delete');
      if (!deleteButton) {
        return;
      }

      // The button's data-id tells us which report to remove
      const reportId = deleteButton.getAttribute('data-id');

      const confirmed = confirm('Are you sure you want to delete this report?');
      if (!confirmed) {
        return; // user cancelled — leave the report untouched
      }

      await runDatabaseMutation(deleteButton, function () {
        return authClient.from('reports').delete().eq('id', reportId).select('id').single();
      }, function (row) {
        const index = reports.findIndex(function (item) { return item.id === row.id; });
        if (index !== -1) reports.splice(index, 1);
        renderDatabaseViews();
      });
    }

    reportsList.addEventListener('click', handleReportDeleteClick);
    recentReportsList.addEventListener('click', handleReportDeleteClick);
    myReportsList.addEventListener('click', handleReportDeleteClick);

    // ---------------------------------------------------------
    // 6. DASHBOARD COUNTERS
    // ---------------------------------------------------------
    function updateDashboard() {
      const totalReports = reports.length;
      const lostReports = reports.filter(function (r) { return r.type === 'lost'; }).length;
      const foundReports = reports.filter(function (r) { return r.type === 'found'; }).length;

      totalCountEl.textContent = totalReports;
      lostCountEl.textContent = lostReports;
      foundCountEl.textContent = foundReports;
    }

    // ---------------------------------------------------------
    // 7. INITIAL LOAD
    // ---------------------------------------------------------
    // Render empty views until verified authentication loads database records.
    renderDatabaseViews();
    applyRoleNavigation();
    initializeAuth();

    // ---------------------------------------------------------
    // Planned for later stages (not implemented yet):
    // - Category and Location filters
    // ---------------------------------------------------------
  
