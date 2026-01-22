import { useState } from 'react';
import { createPortal } from 'react-dom';
import useGallery from '../../hooks/useGallery';
import ImageModal from './ImageModal';

const PostGallery = ({ images }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const imageUrls = (images || [])
    .map(item => {
      if (typeof item === 'object' && item !== null && item.imageUrl)
        return item.imageUrl;
      if (typeof item === 'string') return item;
      return null;
    })
    .filter(url => url);

  const { displayImages, extraCount } = useGallery(imageUrls);

  if (!displayImages || displayImages.length === 0) return null;

  const openModal = index => setSelectedIndex(index);
  const closeModal = () => setSelectedIndex(null);
  const nextImg = () => setSelectedIndex(prev => (prev + 1) % imageUrls.length);
  const prevImg = () =>
    setSelectedIndex(prev => (prev - 1 + imageUrls.length) % imageUrls.length);

  return (
    <>
      {/* --- TRƯỜNG HỢP 1 ẢNH (Theo logic của bạn) --- */}
      {displayImages.length === 1 ? (
        <div
          className='mt-3 w-full cursor-pointer overflow-hidden rounded-xl border border-gray-100 bg-gray-50'
          onClick={() => openModal(0)}
        >
          <img
            src={displayImages[0]}
            alt='post-content'
            className='block max-h-[512px] w-full object-cover shadow-sm transition-opacity hover:opacity-95'
            loading='lazy'
          />
        </div>
      ) : (
        /* --- TRƯỜNG HỢP NHIỀU ẢNH --- */
        <div className='mt-3 grid grid-cols-2 gap-1.5 overflow-hidden rounded-xl'>
          {displayImages.slice(0, 3).map((img, i) => (
            <div
              key={i}
              className={`relative aspect-square cursor-pointer ${displayImages.length === 3 && i === 0 ? 'row-span-2' : ''}`}
              onClick={() => openModal(i)}
            >
              <img
                src={img}
                alt={`img-${i}`}
                className='h-full w-full object-cover transition-all hover:brightness-90'
              />
            </div>
          ))}

          {displayImages.length > 3 && (
            <div
              className='relative aspect-square cursor-pointer'
              onClick={() => openModal(3)}
            >
              <img
                src={displayImages[3]}
                alt='img-4'
                className='h-full w-full object-cover'
              />
              {extraCount > 0 && (
                <div className='absolute inset-0 flex items-center justify-center bg-black/40 text-2xl font-bold text-white'>
                  +{extraCount}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Modal hiển thị ảnh to chi tiết */}
      {selectedIndex !== null &&
        createPortal(
          <ImageModal
            images={imageUrls}
            currentIndex={selectedIndex}
            onClose={closeModal}
            onNext={nextImg}
            onPrev={prevImg}
          />,
          document.getElementById('modal')
        )}
    </>
  );
};

export default PostGallery;
