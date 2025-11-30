export default function DropdownItem({
  icon: Icon,
  text,
  onClick,
  className = '',
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 ${className}`}
    >
      {Icon && (
        <span className='text-xl'>
          <Icon />
        </span>
      )}

      <span>{text}</span>
    </button>
  );
}
