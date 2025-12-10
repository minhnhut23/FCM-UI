// Cập nhật lại ImageCarousel với Aspect Ratio và object-cover

import { useState } from 'react';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';

const ImageCarousel = ({ images }) => {
  // ... (Giữ nguyên phần chuẩn hóa imageUrls và logic currentIndex, nextImage, prevImage)
  const imageUrls = (images || [])
    .map(item =>
      typeof item === 'object' && item !== null && item.imageUrl
        ? item.imageUrl
        : item
    )
    .filter(url => url);

  const [currentIndex, setCurrentIndex] = useState(0);

  if (imageUrls.length === 0) return null;

  const nextImage = () => {
    setCurrentIndex(prevIndex => (prevIndex + 1) % imageUrls.length);
  };

  const prevImage = () => {
    setCurrentIndex(
      prevIndex => (prevIndex - 1 + imageUrls.length) % imageUrls.length
    );
  };

  const currentImage = imageUrls[currentIndex];

  return (
    <div className='relative w-full overflow-hidden rounded-xl border shadow-lg'>
      {/* 💡 SỬ DỤNG ASPECT RATIO CỐ ĐỊNH (Ví dụ: 16:9) */}
      <div className='aspect-w-16 aspect-h-9 relative'>
        <img
          src={currentImage}
          alt={`Event Image ${currentIndex + 1}`}
          // 💡 object-cover: Cố định size khung nhìn (16:9), ảnh sẽ được crop để lấp đầy
          className='h-full w-full object-cover transition duration-300 ease-in-out'
          loading='lazy'
        />
      </div>

      {/* ... (Giữ nguyên Nút Previous, Nút Next và Dấu chấm chỉ thị) ... */}

      {imageUrls.length > 1 && (
        <button
          onClick={prevImage}
          className='absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70'
          aria-label='Previous image'
        >
          <IoChevronBack className='h-6 w-6' />
        </button>
      )}

      {imageUrls.length > 1 && (
        <button
          onClick={nextImage}
          className='absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70'
          aria-label='Next image'
        >
          <IoChevronForward className='h-6 w-6' />
        </button>
      )}

      <div className='absolute right-0 bottom-4 left-0 flex justify-center space-x-2'>
        {imageUrls.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 w-2 rounded-full transition-all ${
              index === currentIndex ? 'w-6 bg-white' : 'bg-white/50'
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
export default ImageCarousel;
