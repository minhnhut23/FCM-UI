export default function ClubCard({ name }) {
  return (
    <div className='flex w-48 flex-col items-center rounded-xl border border-gray-300 bg-white shadow-md'>
      {/* Ảnh banner CLB */}
      <div className='h-24 w-full rounded-t-xl bg-black'></div>

      {/* Nội dung */}
      <div className='flex flex-col items-center p-3'>
        <h3 className='text-base font-semibold'>{name}</h3>
        <button className='mt-2 rounded-full bg-gray-200 px-4 py-1 text-sm font-medium hover:bg-gray-300'>
          Truy cập
        </button>
      </div>
    </div>
  );
}
