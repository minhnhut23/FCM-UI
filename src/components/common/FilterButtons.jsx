import PropTypes from 'prop-types';

function FilterButtons({ filter, onFilterChange, options }) {
  return (
    <div className='mb-4 flex gap-4'>
      {options.map(option => (
        <button
          key={option.value}
          className={`rounded-2xl px-4 py-2 text-sm font-medium transition-colors ${
            filter === option.value ? 'bg-orange-600 text-white' : 'bg-gray-200'
          }`}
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
};

export default FilterButtons;
