function CategoryFilter({ value, onChange, categories }) {
  return (
    <div className="category-filter">
      <label htmlFor="category">Category:</label>
      <select
        id="category"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map(category => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilter;
