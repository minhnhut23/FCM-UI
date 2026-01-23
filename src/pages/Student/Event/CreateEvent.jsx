import { Calendar, Camera, FileText, PenTool, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router';
import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';
import SignaturePad from '../../../components/form/CreateClub/SignaturePad';
import OrganizerInputList from '../../../components/management/Event/OrganizerInputList';
import { useAuth } from '../../../hooks/useAuth';
import { eventService } from '../../../services/eventService';

export default function CreateEvent() {
  const navigate = useNavigate();
  const { id } = useParams(); // Lấy ID từ URL nếu có (dành cho Club Manager)
  const { isAdmin, isStudent } = useAuth();
  const [selectedImages, setSelectedImages] = useState([]);
  const signaturePadRef = useRef(null);
  const [signatureAvailable, setSignatureAvailable] = useState(false);

  // Quản lý danh sách ID của các CLB tổ chức
  // Nếu có ID từ param, mặc định hàng đầu tiên là ID đó
  const [organizerIds, setOrganizerIds] = useState(id ? [id] : ['']);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  // --- Logic xử lý Organizers ---
  const handleAddOrganizer = () => {
    setOrganizerIds([...organizerIds, '']);
  };

  const handleRemoveOrganizer = index => {
    if (organizerIds.length > 1) {
      const newIds = [...organizerIds];
      newIds.splice(index, 1);
      setOrganizerIds(newIds);
    }
  };

  const handleOrganizerChange = (index, value) => {
    const newIds = [...organizerIds];
    newIds[index] = value;
    setOrganizerIds(newIds);
  };

  // --- Xử lý Media ---
  const handleImagesChange = e => {
    const files = Array.from(e.target.files || []);
    const newImages = files.map(file => ({
      file: file,
      preview: URL.createObjectURL(file),
    }));
    setSelectedImages(prev => [...prev, ...newImages]);
    e.target.value = null;
  };

  const removeImage = index => {
    setSelectedImages(prev => {
      const updated = [...prev];
      URL.revokeObjectURL(updated[index].preview);
      updated.splice(index, 1);
      return updated;
    });
  };

  const dataURLtoFile = (dataurl, filename) => {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) u8arr[n] = bstr.charCodeAt(n);
    return new File([u8arr], filename, { type: mime });
  };

  const onSubmit = async data => {
    const formData = new FormData();

    // Quyết định Status
    // Nếu là Admin thì ACTIVE luôn, nếu không thì PENDING
    const eventStatus = isAdmin ? 'ACTIVE' : 'PENDING';
    formData.append('status', eventStatus);
    if (isAdmin) {
      formData.append('addMember', 'false');
    }

    //Logic Organizers
    const validOrganizers = organizerIds.filter(val => val !== '');
    validOrganizers.forEach(orgId => formData.append('organizers', orgId));

    // Các field khác
    Object.keys(data).forEach(key => {
      const value = data[key];
      if (value !== '' && value !== null && value !== undefined) {
        if (key === 'startTime' || key === 'endTime') {
          formData.append(key, value.length === 5 ? `${value}:00` : value);
        } else if (key === 'addMember') {
          formData.append(key, value ? 'true' : 'false');
        } else {
          formData.append(key, value);
        }
      }
    });

    // File & Signature
    if (signatureAvailable) {
      const canvas = signaturePadRef.current;
      formData.append(
        'signatureFile',
        dataURLtoFile(canvas.toDataURL('image/png'), 'signature.png')
      );
    }
    selectedImages.forEach(img => formData.append('images', img.file));

    try {
      await eventService.createEvent(formData);
      alert(
        isAdmin
          ? 'Sự kiện đã được tạo và kích hoạt!'
          : 'Đề xuất đã được gửi và đang chờ duyệt!'
      );
      navigate(-1);
    } catch (error) {
      alert('Lỗi: ' + (error.response?.data?.message || 'Server error'));
    }
  };

  return (
    <div className='min-h-screen bg-white p-6 text-slate-900'>
      <div className='mx-auto mb-10 max-w-5xl'>
        <BackButton />
        <h1 className='text-3xl font-bold tracking-tight'>
          Event Proposal Form
        </h1>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className='mx-auto max-w-5xl space-y-12'
      >
        {/* SECTION 1: THÔNG TIN CHUNG */}
        <section className='space-y-6'>
          <div className='flex items-center gap-2 border-b border-slate-100 pb-2'>
            <FileText size={20} className='text-blue-600' />
            <h2 className='text-lg font-semibold'>General Information</h2>
          </div>

          <div className='grid grid-cols-1 gap-6 md:grid-cols-4'>
            <div className='md:col-span-2'>
              <label className='mb-2 block text-xs font-bold text-slate-500 uppercase'>
                Event Title *
              </label>
              <input
                type='text'
                {...register('name', { required: true })}
                className='w-full rounded-xl bg-slate-50 p-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20'
              />
            </div>
            <div>
              <label className='mb-2 block text-xs font-bold text-slate-500 uppercase'>
                Event Type *
              </label>
              <select
                {...register('eventType', { required: true })}
                defaultValue='CLUB_EVENT'
                className='w-full rounded-xl bg-slate-50 p-4 text-sm outline-none'
              >
                <option value='CLUB_EVENT'>Club Event</option>
                <option value='GENERAL_EVENT'>General Event</option>
              </select>
            </div>
            <div>
              <label className='mb-2 block text-xs font-bold text-slate-500 uppercase'>
                Budget
              </label>
              <input
                type='number'
                {...register('budget')}
                className='w-full rounded-xl bg-slate-50 p-4 text-sm outline-none'
              />
            </div>
          </div>

          {/* COMPONENT DANH SÁCH ĐƠN VỊ TỔ CHỨC */}
          <OrganizerInputList
            organizerIds={organizerIds}
            onAdd={handleAddOrganizer}
            onRemove={handleRemoveOrganizer}
            onChange={handleOrganizerChange}
            isFixed={!!id} // Nếu có ID từ URL thì khóa ô đầu tiên
          />
        </section>
        {/* ADD MEMBER OPTION */}
        {!isAdmin && (
          <div className='mt-4 flex items-center gap-3'>
            <input
              type='checkbox'
              id='addMember'
              {...register('addMember')}
              className='h-4 w-4 rounded border-slate-300'
            />
            <label htmlFor='addMember' className='text-sm text-slate-700'>
              Automatically add all club members as participants
            </label>
          </div>
        )}

        {/* SECTION 2: THỜI GIAN & ĐỊA ĐIỂM */}
        <section className='space-y-6'>
          <div className='flex items-center gap-2 border-b border-slate-100 pb-2'>
            <Calendar size={20} className='text-blue-600' />
            <h2 className='text-lg font-semibold'>Schedule & Venue</h2>
          </div>
          <div className='grid grid-cols-1 gap-8 md:grid-cols-2'>
            <div className='grid grid-cols-2 gap-4'>
              <div className='col-span-2 text-xs font-bold text-slate-400 uppercase'>
                Start Schedule
              </div>
              <input
                type='date'
                {...register('startDate', { required: true })}
                className='rounded-xl bg-slate-50 p-3 text-sm'
              />
              <input
                type='time'
                {...register('startTime', { required: true })}
                className='rounded-xl bg-slate-50 p-3 text-sm'
              />
            </div>
            <div className='grid grid-cols-2 gap-4'>
              <div className='col-span-2 text-xs font-bold text-slate-400 uppercase'>
                End Schedule
              </div>
              <input
                type='date'
                {...register('endDate', { required: true })}
                className='rounded-xl bg-slate-50 p-3 text-sm'
              />
              <input
                type='time'
                {...register('endTime', { required: true })}
                className='rounded-xl bg-slate-50 p-3 text-sm'
              />
            </div>
          </div>
          <input
            type='text'
            {...register('location', { required: true })}
            placeholder='Venue location'
            className='w-full rounded-xl bg-slate-50 p-4 text-sm outline-none'
          />
        </section>

        {/* SECTION 3: NỘI DUNG CHI TIẾT */}
        <section className='space-y-6'>
          <div className='flex items-center gap-2 border-b border-slate-100 pb-2'>
            <PenTool size={20} className='text-blue-600' />
            <h2 className='text-lg font-semibold'>Detailed Proposal</h2>
          </div>
          <div className='space-y-4'>
            <textarea
              {...register('introduction', { required: true })}
              placeholder='Summary'
              className='w-full rounded-xl bg-slate-50 p-4 text-sm'
              rows={2}
            />
            <textarea
              {...register('content', { required: true })}
              placeholder='Agenda'
              className='w-full rounded-xl bg-slate-50 p-4 text-sm'
              rows={4}
            />
            <textarea
              {...register('plan', { required: true })}
              placeholder='Execution Plan'
              className='w-full rounded-xl bg-slate-50 p-4 text-sm'
              rows={2}
            />
          </div>
        </section>

        {/* SECTION 4: HÌNH ẢNH & CHỮ KÝ */}
        <section className='space-y-6'>
          <div className='flex items-center justify-between border-b border-slate-100 pb-2'>
            <h2 className='text-lg font-semibold'>Media & Approval</h2>
            <label
              htmlFor='img-up'
              className='flex cursor-pointer items-center gap-1 text-sm font-bold text-blue-600'
            >
              <Camera size={18} /> Add Photos
            </label>
            <input
              type='file'
              id='img-up'
              multiple
              accept='image/*'
              className='hidden'
              onChange={handleImagesChange}
            />
          </div>

          <div className='grid grid-cols-4 gap-4'>
            {selectedImages.map((img, i) => (
              <div
                key={i}
                className='relative aspect-square overflow-hidden rounded-xl bg-slate-100 shadow-sm'
              >
                <img src={img.preview} className='h-full w-full object-cover' />
                <button
                  type='button'
                  onClick={() => removeImage(i)}
                  className='absolute top-1 right-1 rounded-full bg-white/80 p-1'
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>

          <div className='rounded-2xl border bg-slate-50 p-4'>
            <SignaturePad
              signatureCanvasRef={signaturePadRef}
              onSignatureChange={setSignatureAvailable}
              onSuccessMessage={() => {}}
            />
          </div>
        </section>

        <button
          type='submit'
          disabled={isSubmitting}
          className='w-full rounded-xl bg-blue-600 py-4 font-bold text-white shadow-lg transition-all hover:bg-blue-700 disabled:bg-slate-300'
        >
          {isSubmitting ? 'SUBMITTING...' : 'SUBMIT PROPOSAL'}
        </button>
      </form>
    </div>
  );
}
