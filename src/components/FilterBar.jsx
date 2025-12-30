import { FILTERS, FILTER_LABELS } from '../utils/constants';

function FilterBar({ currentFilter, onFilterChange, taskCounts }) {
  const filters = [
    { key: FILTERS.ALL, label: FILTER_LABELS[FILTERS.ALL], count: taskCounts.all },
    { key: FILTERS.ACTIVE, label: FILTER_LABELS[FILTERS.ACTIVE], count: taskCounts.active },
    { key: FILTERS.COMPLETED, label: FILTER_LABELS[FILTERS.COMPLETED], count: taskCounts.completed },
    { key: FILTERS.ARCHIVED, label: FILTER_LABELS[FILTERS.ARCHIVED], count: taskCounts.archived }
  ];

  return (
    <div className="flex justify-center">
      <div className="tabs tabs-boxed">
        {filters.map(filter => (
          <button
            key={filter.key}
            onClick={() => onFilterChange(filter.key)}
            className={`tab gap-2 ${currentFilter === filter.key ? 'tab-active' : ''}`}
          >
            {filter.label}
            <span className={`badge badge-sm ${currentFilter === filter.key ? 'badge-primary' : 'badge-ghost'}`}>
              {filter.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterBar;
