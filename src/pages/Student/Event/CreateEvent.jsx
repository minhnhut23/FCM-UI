import {
  ArrowLeft,
  Calendar,
  Camera,
  DollarSign,
  FileText,
  MapPin,
  PenTool,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import SignaturePad from '../../../components/form/CreateClub/SignaturePad';
import { clubService } from '../../../services/clubService';
import { eventService } from '../../../services/eventService';

export default function CreateEvent() {
  const navigate = useNavigate();
  const [selectedImages, setSelectedImages] = useState([]);
  const [clubs, setClubs] = useState([]);

  const signaturePadRef = useRef(null);
  const [signatureAvailable, setSignatureAvailable] = useState(false);

  // Tìm đến dòng này và sửa lại thành:
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm(); // Để trống ngoặc hoặc xóa defaultValues bên trong
  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const response = await clubService.fetchAllClubs();
        setClubs(response || []);
      } catch (error) {
        console.error('Error loading clubs:', error);
      }
    };
    fetchClubs();
  }, []);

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

    // --- BƯỚC 1: LỌC DỮ LIỆU "SẠCH" NHƯ POSTMAN ---
    Object.keys(data).forEach(key => {
      const value = data[key];

      // Chỉ append nếu có giá trị (loại bỏ chuỗi rỗng, null, undefined)
      if (value !== '' && value !== null && value !== undefined) {
        if (key === 'startTime' || key === 'endTime') {
          // Thêm giây :00 nếu thiếu
          const formattedTime = value.length === 5 ? `${value}:00` : value;
          formData.append(key, formattedTime);
        } else if (key === 'organizers') {
          // Gửi mảng IDs
          if (Array.isArray(value)) {
            value.forEach(id => formData.append('organizers', id));
          }
        } else {
          formData.append(key, value);
        }
      }
    });

    // --- BƯỚC 2: FILE CHỮ KÝ & ẢNH ---
    // (Giữ nguyên logic chuyển Base64 sang File của bạn)
    if (signatureAvailable) {
      const canvas = signaturePadRef.current;
      const signatureBase64 = canvas.toDataURL('image/png');
      formData.append(
        'signatureFile',
        dataURLtoFile(signatureBase64, 'signature.png')
      );
    }

    selectedImages.forEach(img => formData.append('images', img.file));

    // --- BƯỚC 3: GỌI SERVICE ---
    try {
      await eventService.createEvent(formData);
      alert('Thành công!');
      navigate(-1);
    } catch (error) {
      // Xem lỗi Backend trả về trong tab Network
      console.error('Chi tiết lỗi từ Backend:', error.response?.data);
      alert('Lỗi: ' + (error.response?.data?.message || 'Server error'));
    }
  };
  return (
    <div className='min-h-screen bg-white p-6 text-slate-900'>
      {/* Header */}
      <div className='mx-auto mb-10 max-w-5xl'>
        <button
          onClick={() => navigate(-1)}
          className='group mb-4 flex items-center gap-2 text-slate-400 transition-all hover:text-blue-600'
        >
          <ArrowLeft
            size={18}
            className='transition-transform group-hover:-translate-x-1'
          />
          <span className='text-sm font-medium'>Back to Dashboard</span>
        </button>
        <h1 className='text-3xl font-bold tracking-tight'>
          Event Proposal Form
        </h1>
        <p className='mt-1 text-sm text-slate-500'>
          Please provide detailed information for the event approval process.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit, err =>
          console.log('Validation Errors:', err)
        )}
      >
        {/* SECTION 1: BASIC INFORMATION */}
        <section className='space-y-6'>
          <div className='flex items-center gap-2 border-b border-slate-100 pb-2'>
            <FileText size={20} className='text-blue-600' />
            <h2 className='text-lg font-semibold'>General Information</h2>
          </div>

          <div className='grid grid-cols-1 gap-6 md:grid-cols-4'>
            <div className='md:col-span-2'>
              <label className='mb-2 block text-xs font-bold tracking-wider text-slate-500 uppercase'>
                Event Title *
              </label>
              <input
                type='text'
                {...register('name', { required: true })}
                placeholder='e.g., Annual Tech Symposium 2024'
                className='w-full rounded-xl border-none bg-slate-50 p-4 text-sm transition-all outline-none focus:ring-2 focus:ring-blue-500/20'
              />
            </div>
            {/* TRƯỜNG EVENT TYPE MỚI THÊM VÀO ĐÂY */}
            <div>
              <label className='mb-2 block text-xs font-bold tracking-wider text-slate-500 uppercase'>
                Event Type *
              </label>
              <div className='relative'>
                <ShieldCheck
                  size={16}
                  className='absolute top-1/2 left-4 -translate-y-1/2 text-slate-400'
                />
                <select
                  {...register('eventType', { required: true })}
                  defaultValue='CLUB_EVENT' // Thiết lập giá trị mặc định tại đây
                  className='w-full appearance-none rounded-xl border-none bg-slate-50 p-4 pl-10 text-sm outline-none focus:ring-2 focus:ring-blue-500/20'
                >
                  <option value='CLUB_EVENT'>Club Event (Sự kiện CLB)</option>
                  <option value='GENERAL_EVENT'>
                    General Event (Sự kiện chung)
                  </option>
                </select>
              </div>
            </div>
            <div>
              <label className='mb-2 block text-xs font-bold tracking-wider text-slate-500 uppercase'>
                Estimated Budget
              </label>
              <div className='relative'>
                <DollarSign
                  size={16}
                  className='absolute top-1/2 left-4 -translate-y-1/2 text-slate-400'
                />
                <input
                  type='number'
                  {...register('budget')}
                  className='w-full rounded-xl border-none bg-slate-50 p-4 pl-10 text-sm outline-none focus:ring-2 focus:ring-blue-500/20'
                />
              </div>
            </div>
          </div>

          <div>
            <label className='mb-2 block text-xs font-bold tracking-wider text-slate-500 uppercase'>
              Organizing Entities *
            </label>
            <select
              multiple
              {...register('organizers', { required: true })}
              className='min-h-[100px] w-full rounded-xl border-none bg-slate-50 p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20'
            >
              {clubs.map(club => (
                <option key={club.id} value={club.id} className='px-2 py-1'>
                  {club.name}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* SECTION 2: LOGISTICS */}
        <section className='space-y-6'>
          <div className='flex items-center gap-2 border-b border-slate-100 pb-2'>
            <Calendar size={20} className='text-blue-600' />
            <h2 className='text-lg font-semibold'>Schedule & Venue</h2>
          </div>

          <div className='grid grid-cols-1 gap-8 md:grid-cols-2'>
            <div className='grid grid-cols-2 gap-4'>
              <div className='col-span-2 text-xs font-bold tracking-widest text-slate-400 uppercase'>
                Start Schedule
              </div>
              <input
                type='date'
                {...register('startDate', { required: true })}
                className='rounded-xl bg-slate-50 p-3 text-sm outline-none'
              />
              <input
                type='time'
                {...register('startTime', { required: true })}
                className='rounded-xl bg-slate-50 p-3 text-sm outline-none'
              />
            </div>
            <div className='grid grid-cols-2 gap-4'>
              <div className='col-span-2 text-xs font-bold tracking-widest text-slate-400 uppercase'>
                End Schedule
              </div>
              <input
                type='date'
                {...register('endDate', { required: true })}
                className='rounded-xl bg-slate-50 p-3 text-sm outline-none'
              />
              <input
                type='time'
                {...register('endTime', { required: true })}
                className='rounded-xl bg-slate-50 p-3 text-sm outline-none'
              />
            </div>
          </div>

          <div className='relative'>
            <MapPin
              size={18}
              className='absolute top-4 left-4 text-slate-400'
            />
            <input
              type='text'
              {...register('location', { required: true })}
              placeholder='Specify venue (e.g., Auditorium B, Innovation Hub)'
              className='w-full rounded-xl border-none bg-slate-50 p-4 pl-12 text-sm outline-none focus:ring-2 focus:ring-blue-500/20'
            />
          </div>
        </section>

        {/* SECTION 3: CONTENT */}
        <section className='space-y-6'>
          <div className='flex items-center gap-2 border-b border-slate-100 pb-2'>
            <PenTool size={20} className='text-blue-600' />
            <h2 className='text-lg font-semibold'>Detailed Proposal</h2>
          </div>
          <div className='space-y-4'>
            <textarea
              {...register('introduction', { required: true })}
              placeholder='Executive Summary (Brief overview of the event)'
              rows={2}
              className='w-full resize-none rounded-xl border-none bg-slate-50 p-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20'
            />
            <textarea
              {...register('content', { required: true })}
              placeholder='Detailed Content & Agenda'
              rows={5}
              className='w-full rounded-xl border-none bg-slate-50 p-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20'
            />
            <textarea
              {...register('plan', { required: true })}
              placeholder='Execution Plan (Resource allocation, risks, etc.)'
              rows={3}
              className='w-full rounded-xl border-none bg-slate-50 p-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20'
            />
          </div>
        </section>

        {/* SECTION 4: MEDIA */}
        <section className='space-y-4'>
          <div className='flex items-center justify-between border-b border-slate-100 pb-2'>
            <h2 className='text-lg font-semibold'>Supporting Media</h2>
            <input
              type='file'
              multiple
              accept='image/*'
              onChange={handleImagesChange}
              className='hidden'
              id='event-gallery'
            />
            <label
              htmlFor='event-gallery'
              className='flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-bold text-blue-600 transition-all hover:bg-blue-50'
            >
              <Camera size={18} /> Add Photos
            </label>
          </div>

          {selectedImages.length > 0 ? (
            <div className='grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-6'>
              {selectedImages.map((img, i) => (
                <div
                  key={i}
                  className='group relative aspect-square overflow-hidden rounded-xl bg-slate-100 shadow-sm'
                >
                  <img
                    src={img.preview}
                    alt='preview'
                    className='h-full w-full object-cover transition-transform group-hover:scale-105'
                  />
                  <button
                    type='button'
                    onClick={() => removeImage(i)}
                    className='absolute top-1 right-1 rounded-full bg-white/90 p-1 text-red-500 opacity-0 shadow-sm backdrop-blur transition-opacity group-hover:opacity-100'
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className='rounded-2xl border-2 border-dashed border-slate-100 py-8 text-center text-sm text-slate-400'>
              No photos attached yet.
            </div>
          )}
        </section>

        {/* SECTION 5: APPROVAL */}
        <div className='mb-4 rounded-2xl bg-white p-2'>
          <SignaturePad
            signatureCanvasRef={signaturePadRef}
            onSignatureChange={available => setSignatureAvailable(available)}
            onSuccessMessage={() => {}}
          />
        </div>
        <p className='mb-8 text-xs text-slate-400 italic'>
          By signing above, you confirm that all provided information is
          accurate and adheres to the organization event policy.
        </p>

        <button
          type='submit'
          disabled={isSubmitting}
          className='w-full rounded-xl bg-blue-600 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500'
        >
          {isSubmitting ? 'PROCESSING SUBMISSION...' : 'SUBMIT PROPOSAL'}
        </button>
      </form>
    </div>
  );
}
