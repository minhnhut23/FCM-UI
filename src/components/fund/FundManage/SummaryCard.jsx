export default function SummaryCard({
  title,
  value,
  bgColor,
  textColor,
  Icon,
}) {
  return (
    <div
      className={`flex h-28 basis-1/3 flex-row items-center justify-center rounded-lg ${bgColor} p-5 shadow`}
    >
      {/* Icon bên trái */}
      <Icon className={`h-12 w-12 ${textColor}`} />
      {/* Text bên phải */}
      <div className='ml-4 flex flex-col items-start justify-center'>
        <p className='text-sm text-gray-600'>{title}</p>
        <p className={`text-lg font-bold ${textColor}`}>{value}</p>
      </div>
    </div>
  );
}
