import { ArrowLeft, Camera } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router';

export default function CreateEvent() {
  const navigate = useNavigate();
  const { id: clubId } = useParams();

  const [imagePreview, setImagePreview] = useState(null);
  const [isInternal, setIsInternal] = useState(false);

  // React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      eventName: '',
      startDate: '',
      endDate: '',
      introduction: '',
      content: '',
      reason: '',
      plan: '',
    },
  });

  const handleBack = () => {
    navigate(-1);
  };

  // Handle image upload

  const handleImageChange = e => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Submit form
  const onSubmit = async data => {
    const payload = {
      ...data,
      clubId,
      isInternal,
      image: imagePreview, // Base64 hoặc sau này upload lên server
    };

    console.log('Form data:', payload);
    // TODO: Gọi API tạo sự kiện
    // await eventService.createEvent(payload);

    alert('Tạo sự kiện thành công!');
    navigate(-1);
  };

  return (
    <div className='p-4 sm:p-6'>
      {/* Back button */}
      <button
        onClick={handleBack}
        className='mb-4 flex items-center gap-1 text-sm text-blue-600 hover:underline'
      >
        <ArrowLeft size={16} />
        <span>Back to CLB</span>
      </button>

      {/* Header */}
      <div className='mb-6 flex items-center justify-between'>
        <h1 className='text-xl font-semibold text-gray-800'>Tạo sự kiện</h1>
        <span className='text-sm text-gray-500'>&lt;Tên CLB&gt;</span>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className='space-y-5'>
        {/* Tên Sự kiện */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
          <label className='w-32 shrink-0 text-sm text-gray-700'>
            Tên Sự kiện
          </label>
          <input
            type='text'
            {...register('eventName', {
              required: 'Vui lòng nhập tên sự kiện',
            })}
            className='flex-1 rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
          />
        </div>
        {errors.eventName && (
          <p className='ml-32 text-xs text-red-500'>
            {errors.eventName.message}
          </p>
        )}

        {/* Ngày bắt đầu - Ngày kết thúc */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
          <label className='w-10 shrink-0 text-sm text-gray-700'>From</label>
          <div className='flex flex-1 flex-wrap items-center gap-2'>
            <input
              type='datetime-local'
              {...register('startDate', {
                required: 'Vui lòng chọn ngày bắt đầu',
              })}
              className='flex-1 rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
              placeholder='hh:mm dd/mm/YY'
            />

            <label className='text-sm text-gray-700'>To</label>
            <input
              type='datetime-local'
              {...register('endDate', {
                required: 'Vui lòng chọn ngày kết thúc',
              })}
              className='flex-1 rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
              placeholder='hh:mm dd/mm/YY'
            />
          </div>
        </div>

        {/* Giới thiệu */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
          <label className='w-32 shrink-0 text-sm text-gray-700'>
            Giới thiệu
          </label>
          <input
            type='text'
            {...register('introduction')}
            className='flex-1 rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
          />
        </div>

        {/* Nội dung */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-start'>
          <label className='w-32 shrink-0 pt-2 text-sm text-gray-700'>
            Nội dung
          </label>
          <textarea
            {...register('content')}
            rows={3}
            className='flex-1 resize-none rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
          />
        </div>

        {/* Lí do và mục tiêu */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-start'>
          <label className='w-32 shrink-0 pt-2 text-sm text-gray-700'>
            Lí do và
            <br />
            mục tiêu
          </label>
          <textarea
            {...register('reason')}
            rows={2}
            className='flex-1 resize-none rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
          />
        </div>

        {/* Kế hoạch hoạt động */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-start'>
          <label className='w-32 shrink-0 pt-2 text-sm text-gray-700'>
            Kế hoạch
            <br />
            hoạt động
          </label>
          <textarea
            {...register('plan')}
            rows={2}
            className='flex-1 resize-none rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
          />
        </div>
        <div className='flex flex-1 items-center gap-4'>
          <label className='w-32 shrink-0 pt-2 text-sm text-gray-700'>
            Hình ảnh
          </label>
          {/* Container cho cả Camera và Image Preview */}
          <label className='**h-48 w-48** flex cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-gray-200 transition-colors hover:bg-gray-300'>
            {/* Đã tăng kích thước lên h-48 w-48 */}
            <input
              type='file'
              accept='image/*'
              onChange={handleImageChange}
              className='hidden'
            />
            {imagePreview ? (
              // Nếu có hình ảnh, hiển thị hình ảnh
              <img
                src={imagePreview}
                alt='Preview'
                className='h-full w-full object-cover' // Ảnh sẽ chiếm toàn bộ không gian của container (h-48 w-48)
              />
            ) : (
              // Nếu không có hình ảnh, hiển thị icon Camera
              <Camera size={20} className='text-gray-500' />
            )}
          </label>
          <div className='flex items-center gap-2'>
            <span className='text-sm text-gray-700'>Nội bộ</span>
            <button
              type='button'
              onClick={() => setIsInternal(!isInternal)}
              className={`h-5 w-5 rounded-full border-2 transition-colors ${
                isInternal
                  ? 'border-gray-800 bg-gray-800'
                  : 'border-gray-400 bg-white'
              }`}
            >
              {isInternal && (
                <span className='block h-full w-full scale-50 rounded-full bg-white' />
              )}
            </button>
          </div>
        </div>
        {/* Submit Button */}
        <div className='flex justify-end pt-4'>
          <button
            type='submit'
            disabled={isSubmitting}
            className='rounded-lg bg-gray-800 px-8 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-900 disabled:opacity-50'
          >
            {isSubmitting ? 'Đang xử lý...' : 'Xác nhận'}
          </button>
        </div>
      </form>
    </div>
  );
}
