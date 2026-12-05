import CampusAuthBridge from './components/CampusAuthBridge';
import LoginScreen from './components/LoginScreen';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import Dashboard from './components/Dashboard';
import AddReportModal from './components/AddReportModal';
import ReportDetailsModal from './components/ReportDetailsModal';
import CatalogModal from './components/CatalogModal';
import CategoryModal from './components/CategoryModal';
import RecentReports from './components/RecentReports';
import MyReports from './components/MyReports';
import CategoriesManagement from './components/CategoriesManagement';

export default function Home() {
  return (
    <>
      <LoginScreen />
      <div id="app-container" className="hidden">
        <div className="app-shell">
          <Sidebar />
          <div className="main-content">
            <TopHeader />
            <main className="content-scroll">
              <Dashboard />
              <AddReportModal />
              <ReportDetailsModal />
              <CatalogModal />
              <CategoryModal />
              <RecentReports />
              <MyReports />
              <CategoriesManagement />
            </main>
            <footer>Campus Lost &amp; Found Management System &mdash; IT 415 Group Project</footer>
          </div>
        </div>
      </div>
      <CampusAuthBridge />
    </>
  );
}
