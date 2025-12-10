import useGallery from '../../hooks/useGallery';

const PostGallery = ({ images }) => {
  // 💡 BƯỚC 1: Xử lý ánh xạ dữ liệu ngay trong PostGallery
  // Kiểm tra nếu images là mảng các object (có thuộc tính imageUrl) thì map sang mảng URL.
  // Nếu images là mảng các chuỗi URL (hoặc rỗng), giữ nguyên.
  const imageUrls = (images || [])
    .map(item => {
      // Nếu item là object và có thuộc tính imageUrl, trả về imageUrl.
      if (typeof item === 'object' && item !== null && item.imageUrl) {
        return item.imageUrl;
      }
      // Nếu item là chuỗi (giả định là URL), trả về nó.
      if (typeof item === 'string') {
        return item;
      }
      return null;
    })
    .filter(url => url); // Lọc bỏ các giá trị null

  // 💡 BƯỚC 2: Truyền mảng URL đã chuẩn hóa vào hook
  const { displayImages, extraCount } = useGallery(imageUrls);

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

  // Case ≥2 ảnh (Tôi giả định logic của bạn áp dụng cho >1 ảnh, không chỉ >=5)
  return (
    <div className='mt-3 grid grid-cols-1 gap-2 md:grid-cols-2'>
      {displayImages.slice(0, 3).map((img, i) => (
        <div key={i} className='aspect-w-16 aspect-h-9'>
          <img
            src={img}
            alt={`img-${i}`}
            // Đảm bảo tất cả ảnh đều có chiều cao cố định để lưới đẹp hơn
            className='h-full w-full rounded-lg object-cover'
            loading='lazy'
          />
        </div>
      ))}

      {displayImages.length > 3 && (
        <div className='aspect-w-16 aspect-h-9 relative'>
          <img
            src={displayImages[3]}
            alt='img-4'
            // Sử dụng object-cover để lấp đầy div, object-contain thường làm ảnh nhỏ lại
            className='h-full w-full rounded-lg object-cover'
          />
          {extraCount > 0 && (
            <div className='absolute inset-0 flex items-center justify-center rounded-lg bg-black/50 text-3xl font-bold text-white'>
              +{extraCount}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PostGallery;
