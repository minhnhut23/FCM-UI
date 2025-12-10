// ApplicationFileInput.jsx (Đã sửa)
import { FileText, Quote, X } from 'lucide-react';

export default function ApplicationFileInput({
  fileType,
  currentFile,
  label,
  handleFileSelect,
  isRuleTextFilled = false, // Prop được truyền từ CreateClub
}) {
  const isFileSelected = !!currentFile;
  const requiredKeyword = fileType;

  // 🚨 LOGIC MỚI: Định nghĩa khi nào file là BẮT BUỘC
  const isRequired =
    fileType === 'plan' // Plan File luôn bắt buộc
      ? true
      : fileType === 'rule' && !isRuleTextFilled; // Rule File chỉ bắt buộc nếu Rule Text rỗng

  return (
    <div className='mb-4'>
      <label
        htmlFor={`${fileType}File`}
        className='mb-2 block flex items-center text-lg font-semibold text-gray-700'
      >
        <FileText size={20} className='mr-2 text-blue-500' /> {label}{' '}
        {/* Chỉ hiển thị dấu * nếu file được coi là bắt buộc */}
        {isRequired && <span className='text-red-500'>*</span>}
      </label>
      <input
        id={`${fileType}File`}
        type='file'
        name={`${fileType}File`}
        multiple={false}
        // Cho phép chọn các loại tệp tài liệu phổ biến
        accept='.pdf,.doc,.docx'
        onChange={e => handleFileSelect(e, fileType)}
        className='w-full cursor-pointer rounded-xl border border-gray-300 bg-gray-50 p-3 text-gray-800 shadow-sm file:mr-4 file:rounded-full file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100'
        // 🚨 SỬ DỤNG LOGIC MỚI CHO HTML REQUIRED
        required={isRequired}
        // Xóa dòng onChange bị lặp lại
        // onChange={e => handleFileSelect(e, fileType)}
      />

      {isFileSelected && (
        <div className='mt-3 space-y-1'>
          <p className='text-sm font-medium text-gray-600'>Selected File:</p>
          <div className='flex items-center rounded-lg bg-gray-100 p-2 text-xs text-gray-700'>
            <span className='truncate'>{currentFile.name}</span>
          </div>
        </div>
      )}
      {/* 🚨 LOGIC MỚI: Chỉ hiển thị lỗi nếu file bắt buộc VÀ chưa được chọn */}
      {!isFileSelected && isRequired && (
        <p className='mt-2 text-sm text-red-500'>
          <X size={16} className='mr-1 inline' /> File is required. Name must
          contain <Quote>{requiredKeyword}</Quote>.
        </p>
      )}
    </div>
  );
}
