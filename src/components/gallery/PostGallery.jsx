import useGallery from '../../hooks/useGallery';

const PostGallery = ({ images }) => {
  const { displayImages, extraCount } = useGallery(images);

  if (!displayImages || displayImages.length === 0) return null;

  if (displayImages.length === 1) {
    return (
      <img
        src={displayImages[0]}
        alt={`img`}
        className='mt-3 w-full rounded-lg object-cover'
        loading='lazy'
      />
    );
  }

  // Case ≥5 ảnh
  return (
    <div className='mt-3 grid grid-cols-1 gap-2 md:grid-cols-2'>
      {displayImages.slice(0, 3).map((img, i) => (
        <div key={i}>
          <img
            src={img}
            alt={`img-${i}`}
            className='h-full w-full rounded-lg object-cover'
            loading='lazy'
          />
        </div>
      ))}

      {displayImages.length > 3 && (
        <div className='relative'>
          <img
            src={displayImages[3]}
            alt='img-4'
            className='w-full rounded-lg object-contain'
          />
          {extraCount > 0 && (
            <div className='bg-opacity-50 absolute inset-0 flex items-center justify-center rounded-lg bg-black text-3xl font-bold text-white'>
              +{extraCount}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PostGallery;
