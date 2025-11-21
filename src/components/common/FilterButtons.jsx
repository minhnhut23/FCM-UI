import PropTypes from 'prop-types';

function FilterButtons({
  filter,
  onFilterChange,
  options,
  className,
  buttonClassName,
}) {
  return (
    <div className={`flex gap-4 ${className || ''}`}>
      {options.map(option => (
        <button
          key={option.value}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            filter === option.value ? 'bg-orange-600 text-white' : 'bg-gray-200'
          } ${buttonClassName || ''}`}
          onClick={() => onFilterChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

FilterButtons.propTypes = {
  filter: PropTypes.string.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
  className: PropTypes.string, // ✅ optional now
  buttonClassName: PropTypes.string, // ✅ optional now
};

export default FilterButtons;
