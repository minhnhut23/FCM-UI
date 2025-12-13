import { Image, Smile, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { postService } from '../../services/postService';

export default function CreatePostModal({ isOpen, onClose, clubId, clubName }) {
  const [content, setContent] = useState('');
  const [images, setImages] = useState([]); // File images
  const [imagePreviews, setImagePreviews] = useState([]); // Preview URLs
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef(null);

  // Đóng modal và reset form
  const handleClose = () => {
    // Thu hồi các URL tạm thời để giải phóng bộ nhớ (quan trọng!)
    imagePreviews.forEach(url => URL.revokeObjectURL(url));

    setContent('');
    setImages([]);
    setImagePreviews([]);
    onClose();
  };

  // Xử lý chọn ảnh
  const handleImageSelect = e => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newFiles = Array.from(files);
    // Giới hạn số lượng ảnh (ví dụ: 5 ảnh)
    const totalImages = images.length + newFiles.length;
    if (totalImages > 5) {
      alert('Chỉ có thể tải lên tối đa 5 ảnh.');
      return;
    }

    const newPreviews = newFiles.map(file => URL.createObjectURL(file));

    setImages(prev => [...prev, ...newFiles]);
    setImagePreviews(prev => [...prev, ...newPreviews]);
  };

  // Xóa ảnh đã chọn
  const handleRemoveImage = index => {
    // Thu hồi URL của ảnh bị xóa
    URL.revokeObjectURL(imagePreviews[index]);

    setImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  // Submit bài đăng
  const handleSubmit = async () => {
    if (!content.trim() && images.length === 0) {
      alert('Vui lòng nhập nội dung hoặc thêm ảnh!');
      return;
    }

    setIsSubmitting(true);

    // --- BƯỚC QUAN TRỌNG: TẠO FormData ---
    const formData = new FormData();

    // 1. Thêm dữ liệu text/JSON (Cần phải JSON.stringify nếu BE mong muốn một object)
    // Giả định BE mong muốn các trường text riêng biệt, không cần JSON.stringify cho cả object
    formData.append('clubId', clubId);
    formData.append('content', content.trim());

    // Nếu BE mong muốn cả object postData được gửi dưới dạng JSON string:
    // const postDataJson = JSON.stringify({
    //   clubId: clubId,
    //   content: content.trim(),
    //   hashtags: [],
    // });
    // formData.append('postData', postDataJson);

    // 2. Thêm các file ảnh
    images.forEach(file => {
      // Giả định Backend mong đợi tên trường là 'files' hoặc 'images' cho tất cả các file
      formData.append('images', file);
    });
    // ----------------------------------------

    try {
      // 💡 Gửi FormData object lên service
      await postService.createPost(formData);

      alert('Đăng bài thành công!');
      // TODO: Refresh danh sách posts (có thể gọi hàm refresh từ props nếu có)
      handleClose();
    } catch (error) {
      console.error('Lỗi khi đăng bài:', error);
      alert('Có lỗi xảy ra. Vui lòng thử lại!');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Không render nếu modal đóng
  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center'>
      {/* Overlay */}
      <div className='absolute inset-0 bg-black/50' onClick={handleClose} />

      {/* Modal Content */}
      <div className='relative z-10 w-full max-w-lg rounded-xl bg-white shadow-xl'>
        {/* Header */}
        <div className='flex items-center justify-between border-b border-gray-200 px-4 py-3'>
          <h2 className='text-lg font-semibold text-gray-800'>
            Tạo bài đăng cho {clubName || 'Tên CLB'}
          </h2>
          <button
            onClick={handleClose}
            className='rounded-full p-1 text-gray-500 transition-colors hover:bg-gray-100'
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className='p-4'>
          {/* Textarea */}
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder='Bạn đang nghĩ gì?'
            rows={5}
            className='w-full resize-none border-none bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none'
          />

          {/* Image Previews */}
          {imagePreviews.length > 0 && (
            <div className='mt-3 grid grid-cols-3 gap-2'>
              {imagePreviews.map((preview, index) => (
                <div key={index} className='relative'>
                  <img
                    src={preview}
                    alt={`Preview ${index + 1}`}
                    className='h-24 w-full rounded-lg object-cover'
                  />
                  <button
                    onClick={() => handleRemoveImage(index)}
                    className='absolute -top-1 -right-1 rounded-full bg-red-500 p-1 text-white shadow-md hover:bg-red-600'
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className='flex items-center justify-between border-t border-gray-200 px-4 py-3'>
          {/* Action Icons */}
          <div className='flex items-center gap-3'>
            {/* Image Upload */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className='rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100'
            >
              <Image size={20} />
            </button>
            <input
              ref={fileInputRef}
              type='file'
              accept='image/*'
              multiple
              onChange={handleImageSelect}
              className='hidden'
            />

            {/* Emoji (placeholder) */}
            <button className='rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100'>
              <Smile size={20} />
            </button>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || (!content.trim() && images.length === 0)}
            className='rounded-full border border-gray-300 px-6 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50'
          >
            {isSubmitting ? 'Đang đăng...' : 'Đăng'}
          </button>
        </div>
      </div>
    </div>
  );
}
