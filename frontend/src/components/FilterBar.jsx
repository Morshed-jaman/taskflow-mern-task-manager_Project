const FilterBar = ({
  filters,
  onChange,
  onReset,
  statusOptions = [],
  priorityOptions = [],
  categoryOptions = [],
  sortOptions = [],
}) => (
  <div className="card p-4 sm:p-5">
    <div className="mb-4 flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-semibold text-slate-900">Filter and sort</p>
        <p className="text-xs text-slate-500">Refine your task view by status, category, and priority.</p>
      </div>
      <button type="button" onClick={onReset} className="btn-secondary">
        Clear Filters
      </button>
    </div>

    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      <select
        name="status"
        value={filters.status}
        onChange={onChange}
        className="input-field bg-slate-50"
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
        className="input-field bg-slate-50"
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
        className="input-field bg-slate-50"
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
        className="input-field bg-slate-50"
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
        className="input-field bg-slate-50"
      >
        <option value="desc">Descending</option>
        <option value="asc">Ascending</option>
      </select>
    </div>
  </div>
);

export default FilterBar;
