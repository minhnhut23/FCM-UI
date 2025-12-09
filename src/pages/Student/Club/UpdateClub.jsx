import { CheckCircle, FileText, X } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import InputAvatar from '../../../components/gallery/InputAvatar';

// Dữ liệu mẫu (Giả định fetch từ API khi component mount)
const MOCK_INITIAL_DATA = {
  id: 'CLB001',
  name: 'F-JPC', // Tên CLB đã có, không cho chỉnh sửa
  introduction: 'Đây là giới thiệu của CLB F-JPC, được cập nhật.',
  purpose:
    'Mục đích chính của CLB là tổ chức các sự kiện và hoạt động cộng đồng.',
  rule: 'Các quy tắc đã được thiết lập và phê duyệt.',
  avatarUrl: 'https://i.pravatar.cc/150?img=68', // URL avatar hiện tại
  // backgroundUrl: '', // không dùng trong form này
};

// Truyền clubId và MOCK_INITIAL_DATA vào làm props
export default function UpdateClub({
  clubId = MOCK_INITIAL_DATA.id,
  initialClubData = MOCK_INITIAL_DATA,
}) {
  const fileInputRef = useRef(null);

  // Sử dụng dữ liệu ban đầu từ prop (hoặc mock data)
  const [clubForm, setClubForm] = useState(initialClubData);
  const [uploading, setUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [applicationFiles, setApplicationFiles] = useState([]); // File mới để upload

  // ⚠️ LƯU Ý: Loại bỏ state initialMembers và logic Signature
  // const [initialMembers, setInitialMembers] = useState(initialClubData.members || []);
  // const signaturePadRef = useRef(null);
  // const [signatureAvailable, setSignatureAvailable] = useState(false);

  const showTemporaryMessage = useCallback((message, isError = false) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 5000);
  }, []);

  // ⚠️ LƯU Ý: Loại bỏ handleSignatureStatusChange và logic member/signature

  const handleClick = useCallback(ref => {
    ref.current.click();
  }, []);

  // Logic avatar
  const handleAvatarSelect = e => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (clubForm.avatarUrl && clubForm.avatarUrl.startsWith('blob:')) {
      URL.revokeObjectURL(clubForm.avatarUrl);
    }
    const fileUrl = URL.createObjectURL(file);
    // Lưu file mới và URL tạm thời
    setClubForm(prev => ({ ...prev, avatarUrl: fileUrl, avatarFile: file }));
    setUploading(false);
  };

  // Logic Files
  const handleFilesSelect = e => {
    const files = Array.from(e.target.files);
    if (files.length > 5) {
      showTemporaryMessage('Only a maximum of 5 files is allowed.', true);
      return;
    }
    setApplicationFiles(files);
  };

  // Submit form
  const handleFormChange = useCallback(e => {
    const { name, value } = e.target;
    setClubForm(prev => ({ ...prev, [name]: value }));
  }, []);

  // ⚠️ LƯU Ý: Loại bỏ dataURLtoFile vì không cần chữ ký

  const handleSubmit = async e => {
    e.preventDefault();
    setUploading(true);

    // ✅ Validate cơ bản
    if (!clubForm.introduction || !clubForm.purpose || !clubForm.rule) {
      showTemporaryMessage('Please fill out all required fields.', true);
      setUploading(false);
      return;
    }

    // ✅ Build FormData
    const formData = new FormData();

    // KHÔNG GỬI TÊN CLB NẾU NÓ KHÔNG ĐƯỢC CHỈNH SỬA
    formData.append('clubId', clubId); // Cần club ID để biết CLB nào cần update
    formData.append('introduction', clubForm.introduction);
    formData.append('purpose', clubForm.purpose);
    formData.append('rule', clubForm.rule); // Giữ nguyên rule

    if (clubForm.avatarFile) {
      formData.append('avatarFile', clubForm.avatarFile);
    }

    // Thêm các file đính kèm mới (nếu có)
    applicationFiles.forEach(file => {
      formData.append('files', file);
    });

    // ✅ CALL API
    try {
      console.log('--- FormData content for Update ---');
      for (const pair of formData.entries()) {
        if (pair[1] instanceof File) {
          console.log(pair[0], pair[1].name, pair[1].size, pair[1].type);
        } else {
          console.log(pair[0], pair[1]);
        }
      }
      console.log('-----------------------');

      // 💡 Thay đổi API call từ createClub sang updateClub
      // const response = await clubService.updateClub(clubId, formData);

      // Giả lập API
      await new Promise(resolve => setTimeout(resolve, 1500));

      showTemporaryMessage('Club information updated successfully!');
    } catch (err) {
      console.error(err);
      showTemporaryMessage('Server error or update failed.', true);
    } finally {
      setUploading(false);
    }
  };

  const textAreas = [
    { name: 'introduction', rows: 3, placeholder: 'Introduction (About club)' },
    { name: 'purpose', rows: 3, placeholder: 'Purpose (Club target)' },
    { name: 'rule', rows: 3, placeholder: 'Rule (Club regulations)' },
  ];

  return (
    <div className='flex min-h-screen justify-center'>
      <form
        onSubmit={handleSubmit}
        className='w-full max-w-3xl rounded-lg bg-white p-6 shadow-lg sm:p-8'
      >
        <a href='/stdclb' className='text-sm text-blue-600 hover:underline'>
          ← Back to Clubs
        </a>

        <h1 className='mt-2 mb-6 text-2xl font-bold text-gray-800'>
          Update Club Information
        </h1>

        {/* Avatar Upload */}
        <div className='mb-8 flex items-center gap-6 rounded-lg p-4'>
          <InputAvatar
            label=''
            currentUrl={clubForm.avatarUrl}
            inputRef={fileInputRef}
            onFileSelect={handleAvatarSelect}
            handleClick={handleClick}
            uploading={uploading}
          />
          {/* Thông tin mặc định của Trưởng CLB (Giả định) */}
          <div>
            <h2 className='text-lg font-semibold text-gray-700'>
              Tên sinh viên{' '}
              <span className='font-light text-blue-600'>• President</span>
            </h2>
            <p className='text-sm text-gray-500'>CE000000</p>
          </div>
        </div>

        {/* Main Inputs */}
        <div className='space-y-5'>
          <input
            id='name'
            name='name'
            type='text'
            value={clubForm.name}
            onChange={handleFormChange}
            placeholder='Club Name'
            // 💡 KHÓA CHỈNH SỬA TÊN CLB
            disabled
            className='w-full cursor-not-allowed rounded-xl border border-gray-300 bg-gray-200 p-3 text-gray-800 shadow-sm'
            required
          />
          {textAreas.map(field => (
            <textarea
              key={field.name}
              id={field.name}
              name={field.name}
              rows={field.rows}
              value={clubForm[field.name]}
              onChange={handleFormChange}
              placeholder={field.placeholder}
              className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3 text-gray-800 shadow-sm focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200'
              required
            />
          ))}

          {/* Application Files (Cho phép đính kèm thêm file) */}
          <div className='rounded-xl border border-gray-200 bg-white p-4 shadow-inner'>
            <label
              htmlFor='applicationFiles'
              className='mb-3 block flex items-center text-lg font-semibold text-gray-700'
            >
              <FileText size={20} className='mr-2 text-red-500' /> Additional
              Application Files (Max 5)
            </label>
            {/* ... (Input file và hiển thị file giữ nguyên) ... */}
            <input
              id='applicationFiles'
              type='file'
              name='applicationFiles'
              multiple
              accept='.pdf,.doc,.docx,.xlsx,.pptx'
              onChange={handleFilesSelect}
              className='w-full cursor-pointer rounded-xl border border-gray-300 bg-gray-50 p-3 text-gray-800 shadow-sm file:mr-4 file:rounded-full file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100'
            />

            {applicationFiles.length > 0 && (
              <div className='mt-3 space-y-1'>
                <p className='text-sm font-medium text-gray-600'>
                  Selected Files:
                </p>
                {applicationFiles.map((f, index) => (
                  <div
                    key={index}
                    className='flex items-center rounded-lg bg-gray-100 p-2 text-xs text-gray-700'
                  >
                    <span className='truncate'>{f.name}</span>
                  </div>
                ))}
              </div>
            )}

            {applicationFiles.length > 0 && applicationFiles.length < 2 && (
              <p className='mt-2 text-sm text-yellow-600'>
                <X size={16} className='mr-1 inline' /> Consider attaching more
                documentation.
              </p>
            )}
          </div>

          {/* Success message */}
          {successMessage && (
            <div className='fixed right-4 bottom-4 z-50 flex items-center rounded-xl bg-green-500 px-4 py-3 text-white shadow-xl'>
              <CheckCircle className='mr-2' size={20} />
              {successMessage}
            </div>
          )}

          {/* Submit button */}
          <div className='flex justify-end pt-8'>
            <button
              type='submit'
              className='rounded-xl bg-blue-600 px-8 py-3 text-base font-medium text-white shadow-md transition-all hover:scale-105 hover:bg-blue-700 active:scale-95 disabled:bg-gray-400'
              disabled={uploading}
            >
              {uploading ? 'Updating...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
