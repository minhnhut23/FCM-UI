import { Image, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { postService } from '../../services/postService';

export default function CreatePostModal({
  isOpen,
  onClose,
  clubId,
  onSuccess,
  initialData = null, // If provided, mode is "Edit"
}) {
  const [content, setContent] = useState('');
  const [images, setImages] = useState([]); // New file uploads
  const [imagePreviews, setImagePreviews] = useState([]); // Previews for new files
  const [existingImages, setExistingImages] = useState([]); // 💡 Images already on server
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef(null);
  const isEditMode = !!initialData;

  // 💡 Initialize data when editing
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setContent(initialData.content || '');
        setExistingImages(initialData.imagesUrl || []);
      } else {
        // Reset form for "Create" mode
        setContent('');
        setImages([]);
        setImagePreviews([]);
        setExistingImages([]);
      }
    }
  }, [initialData, isOpen]);

  const handleClose = () => {
    imagePreviews.forEach(url => URL.revokeObjectURL(url));
    onClose();
  };

  const handleImageSelect = e => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    if (images.length + existingImages.length + files.length > 5) {
      alert('Maximum 5 images allowed.');
      return;
    }

    const newPreviews = files.map(file => URL.createObjectURL(file));
    setImages(prev => [...prev, ...files]);
    setImagePreviews(prev => [...prev, ...newPreviews]);
  };

  const handleRemoveNewImage = index => {
    URL.revokeObjectURL(imagePreviews[index]);
    setImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  // 💡 Remove images that were already on the server
  const handleRemoveExistingImage = index => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    const safeContent = content?.trim() || '';
    if (!safeContent && images.length === 0 && existingImages.length === 0) {
      alert('Post cannot be empty!');
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData();

    // 1. Luôn gửi content (hoặc 'data' tùy theo tên field Backend nhận)
    formData.append('content', safeContent);

    // 2. CHỈ gửi những file ẢNH MỚI (binary)
    // Nếu không có ảnh mới, images.length = 0, vòng lặp này sẽ không chạy
    // Điều này giúp hàm Create vẫn đúng (vì lúc create images là mảng mới)
    if (images.length > 0) {
      images.forEach(file => {
        formData.append('images', file);
      });
    }
    // 3. XỬ LÝ ẢNH CŨ (Quan trọng):
    // Nếu Backend của bạn không hỗ trợ nhận List<String> trong UpdatePostRequest
    // mà chỉ có List<MultipartFile>, việc gửi string vào đó sẽ gây lỗi.
    // GIẢI PHÁP: Nếu bạn nói "không cần gửi lại ảnh cũ", hãy thử XÓA dòng gửi existingImages đi.
    // formData.append('existingImages', JSON.stringify(existingImages)); <--- BỎ DÒNG NÀY

    try {
      let response;
      if (isEditMode) {
        response = await postService.updatePost(initialData.postId, formData);
      } else {
        formData.append('clubId', clubId);
        response = await postService.createPost(formData);
      }

      if (onSuccess && response) {
        onSuccess(response.data || response);
      }
      handleClose();
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to save post.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center'>
      <div className='absolute inset-0 bg-black/50' onClick={handleClose} />

      <div className='relative z-10 w-full max-w-lg rounded-xl bg-white shadow-xl'>
        <div className='flex items-center justify-between border-b border-gray-200 px-4 py-3'>
          <h2 className='text-lg font-semibold text-gray-800'>
            {isEditMode ? 'Edit post' : 'Create new post'}
          </h2>
          <button
            onClick={handleClose}
            className='rounded-full p-1 text-gray-500 hover:bg-gray-100'
          >
            <X size={20} />
          </button>
        </div>

        <div className='p-4'>
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder='What is on your mind?'
            rows={5}
            className='w-full resize-none border-none bg-transparent text-sm text-gray-700 outline-none'
          />

          {/* 💡 Combined Image Previews (Existing + New) */}
          <div className='mt-3 grid grid-cols-3 gap-2'>
            {/* Server images */}
            {existingImages.map((url, index) => (
              <div key={`old-${index}`} className='relative'>
                <img
                  src={url}
                  className='h-24 w-full rounded-lg object-cover opacity-80'
                  alt='Old'
                />
                <button
                  onClick={() => handleRemoveExistingImage(index)}
                  className='absolute -top-1 -right-1 rounded-full bg-red-500 p-1 text-white'
                >
                  <X size={12} />
                </button>
              </div>
            ))}
            {/* Locally selected images */}
            {imagePreviews.map((preview, index) => (
              <div key={`new-${index}`} className='relative'>
                <img
                  src={preview}
                  className='h-24 w-full rounded-lg border-2 border-blue-400 object-cover'
                  alt='New'
                />
                <button
                  onClick={() => handleRemoveNewImage(index)}
                  className='absolute -top-1 -right-1 rounded-full bg-red-500 p-1 text-white'
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className='flex items-center justify-between border-t border-gray-200 px-4 py-3'>
          <div className='flex items-center gap-3'>
            <button
              onClick={() => fileInputRef.current?.click()}
              className='rounded-full p-2 text-gray-500 hover:bg-gray-100'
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
          </div>

          <button
            onClick={handleSubmit}
            disabled={
              isSubmitting ||
              (!content.trim() &&
                images.length === 0 &&
                existingImages.length === 0)
            }
            className='rounded-full bg-blue-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50'
          >
            {isSubmitting ? 'Saving...' : isEditMode ? 'Update' : 'Post'}
          </button>
        </div>
      </div>
    </div>
  );
}
