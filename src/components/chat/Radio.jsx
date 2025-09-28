import { useRadioContext } from '../../hooks/useRadioContext';
export default function Radio({ children, ...props }) {
  const { value, onChange } = useRadioContext();
  return (
    <label
      className={`cursor-pointer rounded-full px-4 py-1 shadow transition-all ${
        value === props.value
          ? 'scale-105 bg-blue-600 text-gray-200 shadow-blue-800'
          : 'bg-white shadow-gray-300 hover:shadow-md'
      } `}
    >
      <input
        type='radio'
        className='hidden'
        checked={value === props.value}
        onChange={onChange}
        {...props}
      />
      {children}
    </label>
  );
}
