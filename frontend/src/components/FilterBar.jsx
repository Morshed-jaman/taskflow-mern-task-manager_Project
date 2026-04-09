const FilterBar = ({
  filters,
  onChange,
  onReset,
  statusOptions = [],
  priorityOptions = [],
  categoryOptions = [],
  sortOptions = [],
}) => (
  <div className="card grid gap-4 p-4 md:grid-cols-2 xl:grid-cols-6">
    <select
      name="status"
      value={filters.status}
      onChange={onChange}
      className="input-field"
    >
      <option value="">All Status</option>
      {statusOptions.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>

    <select
      name="priority"
      value={filters.priority}
      onChange={onChange}
      className="input-field"
    >
      <option value="">All Priority</option>
      {priorityOptions.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>

    <select
      name="category"
      value={filters.category}
      onChange={onChange}
      className="input-field"
    >
      <option value="">All Category</option>
      {categoryOptions.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>

    <select
      name="sortBy"
      value={filters.sortBy}
      onChange={onChange}
      className="input-field"
    >
      {sortOptions.map((option) => (
        <option key={option.value} value={option.value}>
          Sort by {option.label}
        </option>
      ))}
    </select>

    <select
      name="order"
      value={filters.order}
      onChange={onChange}
      className="input-field"
    >
      <option value="desc">Descending</option>
      <option value="asc">Ascending</option>
    </select>

    <button type="button" onClick={onReset} className="btn-secondary w-full">
      Clear Filters
    </button>
  </div>
);

export default FilterBar;
