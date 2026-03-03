// Đây là file InputField.jsx
export default function InputField({
  type = 'text',
  label,
  value,
  onChange = () => {},
  placeholder = '',
  readOnly = false,
}) {
  return (
    <div className='col-span-1 flex flex-col'>
      <label className='mb-1 text-sm font-medium text-gray-700'>{label}</label>
      <input
        type={type}
        value={value ?? ''}
        onChange={!readOnly ? onChange : undefined}
        placeholder={placeholder}
        readOnly={readOnly}
        className={`rounded-lg border border-gray-300 p-3 text-base transition duration-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 ${
          readOnly
            ? 'cursor-not-allowed bg-gray-100 text-gray-500'
            : 'bg-white text-gray-800 hover:border-gray-400'
        }`}
      />
    </div>
  );
}
