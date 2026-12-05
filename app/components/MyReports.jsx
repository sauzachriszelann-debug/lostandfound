export default function MyReports() {
  return (
    <section id="my-reports-section" className="page-view hidden">
      <div className="section-heading">
        <h2>My Reports</h2>
        <p className="my-reports-description">
          View the lost and found reports submitted by the currently logged-in Student account.
        </p>
      </div>
      <div id="my-reports-list">
        <div className="placeholder-note">No reports submitted yet.</div>
      </div>
    </section>
  );
}
