import PropTypes from 'prop-types';
import { IoArrowBack } from 'react-icons/io5';

function RollbackButton({ onClick, label = 'Back' }) {
  return (
    <button
      className='flex items-center gap-2 rounded-xl px-2 py-1 text-sm text-gray-700 transition-transform hover:scale-105 hover:bg-gray-200'
      onClick={onClick}
    >
      <IoArrowBack className='h-4 w-4 text-gray-500' />
      {label}
    </button>
  );
}

RollbackButton.propTypes = {
  onClick: PropTypes.func.isRequired,
  label: PropTypes.string,
};

export default RollbackButton;
