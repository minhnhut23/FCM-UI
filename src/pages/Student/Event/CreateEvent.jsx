import { ArrowLeft, Camera, Upload } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
// GIẢ ĐỊNH SERVICE
import { clubService } from '../../../services/clubService';
import { eventService } from '../../../services/eventService';

// GIẢ ĐỊNH CÁC DỮ LIỆU CẦN THIẾT KHÁC (USER ID, LIST ID)
const MOCK_USER_ID = '03102a90-3490-48e0-a430-c3d3870e637a';
// Lưu ý: Dữ liệu clubId được lấy từ useParams

export default function CreateEvent() {
  const navigate = useNavigate();

  const [imagePreview, setImagePreview] = useState(null);
  const [planFileName, setPlanFileName] = useState(null);

  // STATE CHO LOCATIONS
  const [locations, setLocations] = useState([]);
  const [loadingLocations, setLoadingLocations] = useState(true);
  const [locationError, setLocationError] = useState(null);
  // STATE MỚI: CLUBS
  const [clubs, setClubs] = useState([]);
  const [loadingClubs, setLoadingClubs] = useState(true);
  const [clubError, setClubError] = useState(null);
  // React Hook Form
  const {
    register,
    handleSubmit,
    watch,
    setError,
    clearErrors,
    setValue, // Thêm setValue để đặt giá trị mặc định cho location
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      startDate: '',
      endDate: '',
      startTime: '',
      endTime: '',
      introduction: '',
      content: '',
      budget: 0,
      imageFile: null,
      planFile: null,
      // ID này sẽ được cập nhật sau khi fetch Locations
      locationId: '',
      selectedClubId: '',
      createdBy: MOCK_USER_ID,
      organizerIds: null,
    },
  });

  // *** LOGIC GỌI API LOCATION ***
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        setLoadingLocations(true);
        setLocationError(null);

        // Gọi API /locations (Giả định trả về một Page object có trường 'content')
        const response = await eventService.getAllLocations();
        console.log('Locations fetched:', response);
        const locationData = response || [];

        setLocations(locationData);

        // Thiết lập giá trị mặc định cho locationId là ID đầu tiên
        if (locationData.length > 0) {
          setValue('locationId', locationData[0].id);
        }
      } catch (error) {
        console.error('Lỗi khi tải địa điểm:', error);
        setLocationError('Không thể tải danh sách địa điểm. Vui lòng thử lại.');
      } finally {
        setLoadingLocations(false);
      }
    }; // Fetch Clubs
    const fetchClubs = async () => {
      try {
        setLoadingClubs(true);
        // Giả định API clubService.getAllClubs trả về { content: [...] }
        const response = await clubService.fetchAllClubs();
        const clubData = response || [];
        setClubs(clubData);

        // Set giá trị Club mặc định
        if (clubData.length > 0) {
          setValue('selectedClubId', clubData[0].id);
        }
      } catch (error) {
        console.error('Lỗi khi tải CLB:', error);
        setClubError('Không thể tải danh sách CLB.');
      } finally {
        setLoadingClubs(false);
      }
    };

    fetchLocations();
    fetchClubs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Watch fields để kiểm tra validation ngày/giờ
  const watchedFields = watch(['startDate', 'endDate', 'startTime', 'endTime']);

  const handleBack = () => {
    navigate(-1);
  };

  // Handle image upload
  const handleImageChange = e => {
    const file = e.target.files?.[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      clearErrors('imageFile');
    } else {
      setImagePreview(null);
    }
  };

  // Handle plan file upload
  const handlePlanFileChange = e => {
    const file = e.target.files?.[0];
    if (file) {
      setPlanFileName(file.name);
      clearErrors('planFile');
    } else {
      setPlanFileName(null);
    }
  };

  // Submit form
  const onSubmit = async data => {
    // 1. Custom validation ngày giờ (giữ nguyên)
    const startDateTime = new Date(`${data.startDate}T${data.startTime}`);
    const endDateTime = new Date(`${data.endDate}T${data.endTime}`);

    if (startDateTime >= endDateTime) {
      setError('endDate', {
        type: 'custom',
        message: 'Ngày kết thúc phải sau ngày bắt đầu',
      });
      setError('endTime', {
        type: 'custom',
        message: 'Giờ kết thúc phải sau giờ bắt đầu',
      });
      return;
    } else {
      clearErrors('endDate');
      clearErrors('endTime');
    }

    // Kiểm tra CLB đã chọn
    if (!data.selectedClubId) {
      setError('selectedClubId', {
        type: 'required',
        message: 'Vui lòng chọn ít nhất một CLB',
      });
      return;
    }

    // 2. Tạo FormData
    const formData = new FormData();

    // Ánh xạ dữ liệu text/number (giữ nguyên)
    formData.append('name', data.name);
    formData.append('introduction', data.introduction);
    formData.append('content', data.content);
    formData.append('budget', data.budget.toString());

    // 1. Lấy ID CLB (giá trị đơn) và đặt vào mảng
    const selectedClubIds = [data.selectedClubId]; // 2. Gửi MẢNG ID TỔ CHỨC DƯỚI DẠNG CHUỖI JSON
    formData.append('organizerIds', JSON.stringify(selectedClubIds));
    // Ánh xạ Location ID (giữ nguyên)
    formData.append('locationIds', JSON.stringify([data.locationId]));

    // Ánh xạ Ngày/Giờ (giữ nguyên)
    formData.append('startDate', data.startDate);
    formData.append('endDate', data.endDate);
    formData.append('startTime', data.startTime);
    formData.append('endTime', data.endTime);

    // Ánh xạ UUIDs (giữ nguyên)
    formData.append('createdBy', MOCK_USER_ID);

    // Ánh xạ Files (giữ nguyên)
    if (data.imageFile && data.imageFile.length > 0) {
      formData.append('images', data.imageFile[0]);
    }
    if (data.planFile && data.planFile.length > 0) {
      formData.append('planFile', data.planFile[0]);
    }

    // 3. Gửi API
    try {
      await eventService.createEvent(formData);
      alert('Tạo sự kiện thành công!');
      navigate(-1);
    } catch (error) {
      console.error('Tạo sự kiện thất bại:', error);
      alert('Tạo sự kiện thất bại: ' + (error.message || 'Lỗi không xác định'));
    }
  };

  return (
    <div className='p-4 sm:p-6'>
      {/* Back button */}
      <button
        onClick={handleBack}
        className='mb-4 flex items-center gap-1 text-sm text-blue-600 hover:underline'
      >
        <ArrowLeft size={16} />
        <span>Quay lại</span>
      </button>

      {/* Header */}
      <div className='mb-6 flex items-center justify-between'>
        <h1 className='text-xl font-semibold text-gray-800'>Tạo sự kiện mới</h1>
      </div>
      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className='space-y-5'>
        {/* CLB TỔ CHỨC (selectedClubId) - MỚI */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
          <label className='w-32 shrink-0 text-sm text-gray-700'>
            CLB Tổ chức *
          </label>
          <select
            {...register('selectedClubId', {
              required: 'Vui lòng chọn CLB tổ chức',
            })}
            disabled={loadingClubs || clubError}
            // THAM KHẢO: Nếu muốn đa chọn: thêm 'multiple' và logic xử lý mảng
            // multiple
            className='flex-1 rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 disabled:opacity-70'
          >
            {loadingClubs && <option value=''>Đang tải CLB...</option>}
            {clubError && (
              <option value='' className='text-red-500'>
                {clubError}
              </option>
            )}

            {!loadingClubs && clubs.length === 0 && (
              <option value=''>Không có CLB khả dụng</option>
            )}

            {clubs.map(club => (
              <option key={club.id} value={club.id}>
                {club.name}
              </option>
            ))}
          </select>
        </div>
        {errors.selectedClubId && (
          <p className='ml-32 text-xs text-red-500'>
            {errors.selectedClubId.message}
          </p>
        )}

        {/* Tên Sự kiện (name) */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
          <label className='w-32 shrink-0 text-sm text-gray-700'>
            Tên Sự kiện *
          </label>
          <input
            type='text'
            {...register('name', {
              required: 'Vui lòng nhập tên sự kiện',
              maxLength: {
                value: 150,
                message: 'Tên không được vượt quá 150 ký tự',
              },
            })}
            className='flex-1 rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
          />
        </div>
        {errors.name && (
          <p className='ml-32 text-xs text-red-500'>{errors.name.message}</p>
        )}

        {/* Ngày/Giờ bắt đầu - Ngày/Giờ kết thúc */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-start'>
          <label className='w-32 shrink-0 pt-2 text-sm text-gray-700'>
            Ngày & Giờ *
          </label>
          <div className='flex flex-1 flex-col gap-2'>
            <div className='flex gap-2'>
              {/* Start Date */}
              <input
                type='date'
                {...register('startDate', {
                  required: 'Ngày bắt đầu là bắt buộc',
                })}
                className='w-1/2 rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
              />
              {/* Start Time */}
              <input
                type='time'
                {...register('startTime', {
                  required: 'Giờ bắt đầu là bắt buộc',
                })}
                className='w-1/2 rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
              />
            </div>
            <div className='flex gap-2'>
              {/* End Date */}
              <input
                type='date'
                {...register('endDate', {
                  required: 'Ngày kết thúc là bắt buộc',
                })}
                className='w-1/2 rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
              />
              {/* End Time */}
              <input
                type='time'
                {...register('endTime', {
                  required: 'Giờ kết thúc là bắt buộc',
                })}
                className='w-1/2 rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
              />
            </div>
          </div>
        </div>
        {(errors.startDate ||
          errors.endDate ||
          errors.startTime ||
          errors.endTime) && (
          <p className='ml-32 text-xs text-red-500'>
            Vui lòng nhập đầy đủ Ngày và Giờ, và Ngày kết thúc phải sau Ngày bắt
            đầu.
          </p>
        )}

        {/* Địa điểm (locationId) */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
          <label className='w-32 shrink-0 text-sm text-gray-700'>
            Địa điểm *
          </label>
          <select
            {...register('locationId', {
              required: 'Vui lòng chọn địa điểm tổ chức',
            })}
            disabled={loadingLocations || locationError} // Disable khi đang load hoặc có lỗi
            className='flex-1 rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 disabled:opacity-70'
          >
            {loadingLocations && <option value=''>Đang tải địa điểm...</option>}
            {locationError && (
              <option value='' className='text-red-500'>
                {locationError}
              </option>
            )}

            {!loadingLocations && locations.length === 0 && (
              <option value=''>Không có địa điểm khả dụng</option>
            )}

            {locations.map(location => (
              <option key={location.id} value={location.id}>
                {location.name}
              </option>
            ))}
          </select>
        </div>
        {errors.locationId && (
          <p className='ml-32 text-xs text-red-500'>
            {errors.locationId.message}
          </p>
        )}

        {/* Giới thiệu (introduction) */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-start'>
          <label className='w-32 shrink-0 pt-2 text-sm text-gray-700'>
            Giới thiệu *
          </label>
          <textarea
            {...register('introduction', {
              required: 'Giới thiệu là bắt buộc',
            })}
            rows={2}
            className='flex-1 resize-none rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
          />
        </div>
        {errors.introduction && (
          <p className='ml-32 text-xs text-red-500'>
            {errors.introduction.message}
          </p>
        )}

        {/* Nội dung (content) */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-start'>
          <label className='w-32 shrink-0 pt-2 text-sm text-gray-700'>
            Nội dung *
          </label>
          <textarea
            {...register('content', { required: 'Nội dung là bắt buộc' })}
            rows={3}
            className='flex-1 resize-none rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
          />
        </div>
        {errors.content && (
          <p className='ml-32 text-xs text-red-500'>{errors.content.message}</p>
        )}

        {/* Ngân sách (Budget) */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
          <label className='w-32 shrink-0 text-sm text-gray-700'>
            Ngân sách (₫)
          </label>
          <input
            type='number'
            step='any'
            min='0'
            {...register('budget', {
              valueAsNumber: true,
              min: {
                value: 0,
                message: 'Ngân sách phải >= 0',
              },
            })}
            className='flex-1 rounded-lg bg-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
          />
        </div>
        {errors.budget && (
          <p className='ml-32 text-xs text-red-500'>{errors.budget.message}</p>
        )}

        {/* Hình ảnh */}
        <div className='flex flex-col gap-4 sm:flex-row sm:items-start'>
          <label className='w-32 shrink-0 pt-2 text-sm text-gray-700'>
            Hình ảnh
          </label>
          <div className='flex flex-1 items-center gap-4'>
            <label className='flex h-32 w-32 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-gray-200 transition-colors hover:bg-gray-300'>
              <input
                type='file'
                accept='image/*'
                {...register('imageFile')}
                onChange={e => {
                  handleImageChange(e);
                  register('imageFile').onChange(e);
                }}
                className='hidden'
              />
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt='Preview'
                  className='h-full w-full object-cover'
                />
              ) : (
                <Camera size={24} className='text-gray-500' />
              )}
            </label>
          </div>
        </div>

        {/* File Kế hoạch (planFile) */}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
          <label className='w-32 shrink-0 text-sm text-gray-700'>
            File Kế hoạch
          </label>
          <label className='flex flex-1 cursor-pointer items-center gap-2 rounded-lg bg-gray-200 px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-300'>
            <Upload size={16} />
            <span className='truncate'>
              {planFileName || 'Chọn file (PDF, DOCx, XLSX...)'}
            </span>
            <input
              type='file'
              accept='.pdf,.doc,.docx,.xls,.xlsx'
              {...register('planFile')}
              onChange={e => {
                handlePlanFileChange(e);
                register('planFile').onChange(e);
              }}
              className='hidden'
            />
          </label>
        </div>

        {/* Submit Button */}
        <div className='flex justify-end pt-4'>
          <button
            type='submit'
            disabled={isSubmitting || loadingLocations || locationError}
            className='rounded-lg bg-blue-600 px-8 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50'
          >
            {isSubmitting ? 'Đang xử lý...' : 'Xác nhận tạo sự kiện'}
          </button>
        </div>
      </form>
    </div>
  );
}
