import { IoChevronBack, IoChevronForward, IoClose } from 'react-icons/io5';

export default function ImageModal({
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}) {
  if (currentIndex === null) return null;

  return (
    <div className='fixed inset-0 top-0 left-0 z-[100000] flex h-dvh w-dvw items-center justify-center bg-black/90 backdrop-blur-sm'>
      {/* Nút đóng */}
      <button
        onClick={onClose}
        className='absolute top-5 right-5 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20'
      >
        <IoClose size={30} />
      </button>

      {/* Nút Back */}
      {images.length > 1 && (
        <button
          onClick={onPrev}
          className='absolute left-5 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20'
        >
          <IoChevronBack size={30} />
        </button>
      )}

      {/* Ảnh hiển thị */}
      <div
        className='relative flex h-full w-full items-center justify-center p-4'
        onClick={onClose}
      >
        <img
          src={images[currentIndex]}
          alt='Full size'
          className='max-h-full max-w-full object-contain'
          onClick={e => e.stopPropagation()}
        />
      </div>

      {/* Nút Next */}
      {images.length > 1 && (
        <button
          onClick={onNext}
          className='absolute right-5 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20'
        >
          <IoChevronForward size={30} />
        </button>
      )}

      {/* Chỉ số ảnh */}
      <div className='absolute bottom-5 left-1/2 -translate-x-1/2 font-medium text-white'>
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
}
