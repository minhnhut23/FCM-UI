import { useState } from 'react';
import { IoChevronBack } from 'react-icons/io5';
import FormField from '../../../components/form/SendApplication/FormField';

// Danh sách loại đơn (Application Types)
const applicationTypes = [
  { value: 'event_report', label: 'Báo cáo Sự kiện' },
  { value: 'club_creation', label: 'Đăng ký thành lập CLB' },
  { value: 'other', label: 'Khác' },
];

export default function Application() {
  const [formData, setFormData] = useState({
    applicationType: applicationTypes[0].value,
    title: '',
    clubName: '', // Tên CLB (Có thể là tên CLB hiện tại hoặc tên CLB muốn tạo)
    introduction: '', // Giới thiệu (Tùy thuộc loại đơn)
    purpose: '', // Mục đích
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Xử lý thay đổi input
  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Xử lý gửi form
  const handleSubmit = async e => {
    e.preventDefault();

    if (isSubmitting) return;

    // Kiểm tra dữ liệu đơn giản
    if (!formData.title || !formData.clubName || !formData.purpose) {
      alert('Vui lòng điền đầy đủ các trường bắt buộc.');
      return;
    }

    setIsSubmitting(true);

    // 💡 THAY THẾ bằng API call thực tế của bạn để gửi đơn
    console.log('Sending application:', formData);
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    alert('Đơn đăng ký đã được gửi thành công!');
  };

  return (
    <div className='mx-auto min-h-screen max-w-2xl bg-white p-6 shadow-xl'>
      {/* Header */}
      <div className='mb-6 border-b pb-4'>
        <button className='mb-4 flex items-center text-blue-600 hover:text-blue-800'>
          <IoChevronBack className='mr-1' /> Back to CLB
        </button>
        <h1 className='text-3xl font-bold'>Send Application</h1>
      </div>

      <form onSubmit={handleSubmit} className='space-y-6'>
        {/* Tiêu đề đơn */}
        <FormField
          label='Tiêu đề đơn'
          name='title'
          value={formData.title}
          placeholder='Nhập tiêu đề của đơn...'
          handleChange={handleChange}
          rows={1}
        />
        {/* Tên CLB */}
        <FormField
          label='Tên CLB'
          name='clubName'
          value={formData.clubName}
          placeholder='Nhập tên CLB...'
          handleChange={handleChange}
          rows={1}
        />
        {/* Giới thiệu (Textarea) */}
        <FormField
          label='Giới thiệu'
          name='introduction'
          value={formData.introduction}
          type='textarea'
          rows={3}
          placeholder='Mô tả tóm tắt nội dung đơn...'
          handleChange={handleChange}
        />
        {/* Mục đích (Textarea) */}
        <FormField
          label='Mục đích'
          name='purpose'
          value={formData.purpose}
          type='textarea'
          rows={4}
          placeholder='Giải thích mục đích chi tiết của đơn này...'
          handleChange={handleChange}
        />
        {/* Nút Xác nhận */}
        <div className='flex justify-end pt-4'>
          <button
            type='submit'
            disabled={isSubmitting}
            className={`rounded-lg px-8 py-3 font-semibold transition-colors ${
              isSubmitting
                ? 'cursor-not-allowed bg-gray-300 text-gray-500'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            {isSubmitting ? 'Đang gửi...' : 'Xác nhận'}
          </button>
        </div>
      </form>
    </div>
  );
}
