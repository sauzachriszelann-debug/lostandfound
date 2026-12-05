export default function RecentReports() {
  return (
    <section id="reports-section">
      <div className="section-heading">
        <h2 id="recent-reports-heading">Recent Reports</h2>
        <button type="button" className="section-link-button" id="view-all-reports-btn">View All &rarr;</button>
      </div>
      <div id="recent-reports-list">
        <div className="placeholder-note">
          No reports yet. Once the form is connected, submitted items will be listed here as cards.
        </div>
      </div>
    </section>
  );
}
