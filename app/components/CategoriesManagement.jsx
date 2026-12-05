export default function CategoriesManagement() {
  return (
    <section id="categories-section" className="page-view hidden">
      <div className="management-header">
        <div>
          <h2>Categories Management</h2>
          <p>Organize and manage classification tags for reported items.</p>
        </div>
        <div className="management-actions">
          <button type="button" className="category-primary-btn" id="add-category-btn">+ Add New Category</button>
        </div>
      </div>
      <div className="categories-grid" id="categories-grid"></div>
    </section>
  );
}
