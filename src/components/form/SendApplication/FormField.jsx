export default function FormField({
  label,
  name,
  value,
  type = 'text',
  placeholder,
  rows,
  handleChange,
}) {
  return (
    <div className='mb-4'>
      <label className='mb-2 block text-lg font-semibold' htmlFor={name}>
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          rows={rows}
          className='w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none'
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className='w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none'
        />
      )}
    </div>
  );
}
