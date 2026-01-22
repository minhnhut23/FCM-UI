import { Image, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { postService } from '../../services/postService';

export default function CreatePostModal({
  isOpen,
  onClose,
  clubId,
  onSuccess,
  initialData = null,
}) {
  const [content, setContent] = useState('');
  const [newFiles, setNewFiles] = useState([]); // Storage for actual File objects
  const [newPreviews, setNewPreviews] = useState([]); // Storage for local blob URLs
  const [existingImages, setExistingImages] = useState([]); // Strings (URLs from server)
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef(null);
  const isEditMode = !!initialData;

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setContent(initialData.content || '');
        setExistingImages(initialData.imagesUrl || []);
        // Reset new uploads when editing starts
        setNewFiles([]);
        setNewPreviews([]);
      } else {
        setContent('');
        setNewFiles([]);
        setNewPreviews([]);
        setExistingImages([]);
      }
    }
  }, [initialData, isOpen]);

  const handleClose = () => {
    newPreviews.forEach(url => URL.revokeObjectURL(url));
    onClose();
  };

  const handleImageSelect = e => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    if (newFiles.length + existingImages.length + files.length > 5) {
      alert('Maximum 5 images allowed.');
      return;
    }

    const localURLs = files.map(file => URL.createObjectURL(file));
    setNewFiles(prev => [...prev, ...files]);
    setNewPreviews(prev => [...prev, ...localURLs]);
  };

  const handleRemoveNew = index => {
    URL.revokeObjectURL(newPreviews[index]);
    setNewFiles(prev => prev.filter((_, i) => i !== index));
    setNewPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleRemoveExisting = index => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const formData = new FormData();
    formData.append('content', content.trim());

    try {
      // 1. Process Existing Images (Convert URLs back to Files)
      for (const url of existingImages) {
        try {
          const res = await fetch(url);
          const blob = await res.blob();
          const name = url.split('/').pop() || 'existing.jpg';
          formData.append(
            'images',
            new File([blob], name, { type: blob.type })
          );
        } catch (err) {
          console.error('Could not re-upload existing image:', url);
        }
      }

      // 2. Process New Uploads
      newFiles.forEach(file => formData.append('images', file));

      let result;
      if (isEditMode) {
        result = await postService.updatePost(initialData.postId, formData);
      } else {
        formData.append('clubId', clubId);
        result = await postService.createPost(formData);
      }

      if (onSuccess) onSuccess(result.data || result);
      handleClose();
    } catch (error) {
      console.error('Submit Error:', error);
      alert(
        'Upload failed. Try using smaller images or checking your connection.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
      <div
        className='absolute inset-0 bg-black/60 backdrop-blur-sm'
        onClick={handleClose}
      />

      <div className='relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl'>
        <div className='flex items-center justify-between border-b px-6 py-4'>
          <h2 className='text-xl font-bold text-gray-800'>
            {isEditMode ? 'Edit Post' : 'New Post'}
          </h2>
          <button
            onClick={handleClose}
            className='rounded-full p-2 hover:bg-gray-100'
          >
            <X size={20} />
          </button>
        </div>

        <div className='max-h-[60vh] overflow-y-auto p-6'>
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="What's on your mind?"
            rows={4}
            className='w-full resize-none border-none text-lg outline-none'
          />

          <div className='mt-4 grid grid-cols-3 gap-3'>
            {/* Displaying Existing Images from Server */}
            {existingImages.map((url, idx) => (
              <div key={`old-${idx}`} className='relative aspect-square'>
                <img
                  src={url}
                  className='h-full w-full rounded-xl border object-cover'
                  alt=''
                />
                <button
                  onClick={() => handleRemoveExisting(idx)}
                  className='absolute -top-2 -right-2 rounded-full bg-red-500 p-1 text-white shadow-lg'
                >
                  <X size={14} />
                </button>
              </div>
            ))}

            {/* Displaying Newly Selected Previews */}
            {newPreviews.map((url, idx) => (
              <div key={`new-${idx}`} className='relative aspect-square'>
                <img
                  src={url}
                  className='h-full w-full rounded-xl border-2 border-blue-500 object-cover'
                  alt=''
                />
                <div className='absolute bottom-2 left-2 rounded-md bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white'>
                  NEW
                </div>
                <button
                  onClick={() => handleRemoveNew(idx)}
                  className='absolute -top-2 -right-2 rounded-full bg-red-500 p-1 text-white shadow-lg'
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className='flex items-center justify-between border-t bg-gray-50 px-6 py-4'>
          <button
            onClick={() => fileInputRef.current?.click()}
            className='flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700'
          >
            <Image size={24} />
            <span>Photo</span>
          </button>
          <input
            ref={fileInputRef}
            type='file'
            accept='image/*'
            multiple
            className='hidden'
            onChange={handleImageSelect}
          />

          <button
            onClick={handleSubmit}
            disabled={
              isSubmitting ||
              (!content.trim() &&
                newFiles.length === 0 &&
                existingImages.length === 0)
            }
            className='rounded-full bg-blue-600 px-10 py-2.5 font-bold text-white transition-all hover:bg-blue-700 disabled:opacity-50'
          >
            {isSubmitting ? 'Saving...' : isEditMode ? 'Update' : 'Post'}
          </button>
        </div>
      </div>
    </div>
  );
}
