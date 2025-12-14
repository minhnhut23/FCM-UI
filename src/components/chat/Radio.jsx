import { useRadioContext } from '../../hooks/useRadioContext';

export default function Radio({ children, value: optionValue, ...props }) {
  const { value, onChange } = useRadioContext();
  const checked = value === optionValue;

  return (
    <label
      className={`cursor-pointer rounded-full px-4 py-1 shadow transition-all ${
        checked
          ? 'scale-105 bg-blue-600 text-gray-200 shadow-blue-800'
          : 'bg-white shadow-gray-300 hover:shadow-md'
      }`}
    >
      <input
        type='radio'
        className='hidden'
        checked={checked}
        onChange={onChange}
        value={optionValue}
        {...props}
      />
      {children}
    </label>
  );
}
