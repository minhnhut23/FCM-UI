import { Calendar, Camera, FileText, PenTool, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router';
import Swal from 'sweetalert2';
import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';
import SignaturePad from '../../../components/form/CreateClub/SignaturePad';
import OrganizerInputList from '../../../components/management/Event/OrganizerInputList';
import { useAuth } from '../../../hooks/useAuth';
import { eventService } from '../../../services/eventService';

export default function CreateEvent() {
  const navigate = useNavigate();
  const { id } = useParams(); // Club ID from URL
  const { isAdmin } = useAuth();
  const [selectedImages, setSelectedImages] = useState([]);
  const signaturePadRef = useRef(null);
  const [signatureAvailable, setSignatureAvailable] = useState(false);

  // Manage organizer list. If ID exists in URL, lock the first row to that ID.
  const [organizerIds, setOrganizerIds] = useState(id ? [id] : ['']);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  // --- Organizer Handlers ---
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

  // --- Media Handlers ---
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

    // Set Status: ACTIVE for Admin, PENDING for Students/Managers
    const eventStatus = isAdmin ? 'ACTIVE' : 'PENDING';
    formData.append('status', eventStatus);
    if (isAdmin) {
      formData.append('addMember', 'false');
    }

    // Organizers Logic
    const validOrganizers = organizerIds.filter(val => val !== '');
    validOrganizers.forEach(orgId => formData.append('organizers', orgId));

    // Append Form Data
    Object.keys(data).forEach(key => {
      const value = data[key];
      if (value !== '' && value !== null && value !== undefined) {
        if (key === 'startTime' || key === 'endTime') {
          formData.append(key, value.length === 5 ? `${value}:00` : value);
        } else if (key === 'addMember') {
          // Send as string 'true' or 'false'
          formData.append(key, value ? 'true' : 'false');
        } else {
          formData.append(key, value);
        }
      }
    });

    // If Admin creates, usually addMember is false by default
    if (isAdmin && !data.addMember) {
      formData.append('addMember', 'false');
    }

    // Signature Processing
    if (signatureAvailable) {
      const canvas = signaturePadRef.current;
      formData.append(
        'signatureFile',
        dataURLtoFile(canvas.toDataURL('image/png'), 'signature.png')
      );
    }

    // Images Processing
    selectedImages.forEach(img => formData.append('images', img.file));

    try {
      await eventService.createEvent(formData);

      // Redirect to Club Page with Success Notification state
      navigate(`/club/${id}`, {
        state: {
          activeTab: 'Events',
          swal: {
            title: isAdmin ? 'Event Created!' : 'Proposal Submitted!',
            text: isAdmin
              ? 'The event is now live and visible to everyone.'
              : 'Your event proposal has been sent for approval.',
            icon: 'success',
          },
        },
      });
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: error.response?.data?.message || 'Failed to submit proposal.',
        icon: 'error',
        confirmButtonColor: '#2563eb',
      });
    }
  };

  return (
    <div className='min-h-screen bg-white p-6 text-slate-900'>
      <div className='mx-auto mb-10 max-w-5xl'>
        <BackButton />
        <h1 className='text-3xl font-bold tracking-tight'>
          Event Proposal Form
        </h1>
        <p className='text-slate-500'>
          Please fill in the details below to propose a new event.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className='mx-auto max-w-5xl space-y-12'
      >
        {/* SECTION 1: GENERAL INFO */}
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
                placeholder='Enter event name'
                {...register('name', { required: true })}
                className='w-full rounded-xl bg-slate-50 p-4 text-sm transition-all outline-none focus:ring-2 focus:ring-blue-500/20'
              />
            </div>
            <div>
              <label className='mb-2 block text-xs font-bold tracking-wider text-slate-500 uppercase'>
                Event Type *
              </label>
              <select
                {...register('eventType', { required: true })}
                defaultValue='CLUB_EVENT'
                className='w-full rounded-xl bg-slate-50 p-4 text-sm outline-none'
              >
                <option value='CLUB_EVENT'>Club Internal Event</option>
                <option value='GENERAL_EVENT'>General Public Event</option>
              </select>
            </div>
            <div>
              <label className='mb-2 block text-xs font-bold tracking-wider text-slate-500 uppercase'>
                Estimated Budget
              </label>
              <input
                type='number'
                placeholder='0.00'
                {...register('budget')}
                className='w-full rounded-xl bg-slate-50 p-4 text-sm outline-none'
              />
            </div>
          </div>

          <OrganizerInputList
            organizerIds={organizerIds}
            onAdd={handleAddOrganizer}
            onRemove={handleRemoveOrganizer}
            onChange={handleOrganizerChange}
            isFixed={!!id}
          />

          {!isAdmin && (
            <div className='mt-4 flex items-center gap-3 rounded-lg border border-blue-50 bg-blue-50/30 p-4'>
              <input
                type='checkbox'
                id='addMember'
                {...register('addMember')}
                className='h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500'
              />
              <label
                htmlFor='addMember'
                className='text-sm font-medium text-slate-700'
              >
                Automatically add all club members as participants
              </label>
            </div>
          )}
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

        {/* SECTION 2: SCHEDULE & VENUE */}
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
                className='rounded-xl bg-slate-50 p-3 text-sm focus:ring-2 focus:ring-blue-500/20'
              />
              <input
                type='time'
                {...register('startTime', { required: true })}
                className='rounded-xl bg-slate-50 p-3 text-sm focus:ring-2 focus:ring-blue-500/20'
              />
            </div>
            <div className='grid grid-cols-2 gap-4'>
              <div className='col-span-2 text-xs font-bold text-slate-400 uppercase'>
                End Schedule
              </div>
              <input
                type='date'
                {...register('endDate', { required: true })}
                className='rounded-xl bg-slate-50 p-3 text-sm focus:ring-2 focus:ring-blue-500/20'
              />
              <input
                type='time'
                {...register('endTime', { required: true })}
                className='rounded-xl bg-slate-50 p-3 text-sm focus:ring-2 focus:ring-blue-500/20'
              />
            </div>
          </div>
          <input
            type='text'
            {...register('location', { required: true })}
            placeholder='Location / Venue Name'
            className='w-full rounded-xl bg-slate-50 p-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20'
          />
        </section>

        {/* SECTION 3: DETAILED PROPOSAL */}
        <section className='space-y-6'>
          <div className='flex items-center gap-2 border-b border-slate-100 pb-2'>
            <PenTool size={20} className='text-blue-600' />
            <h2 className='text-lg font-semibold'>Detailed Content</h2>
          </div>
          <div className='space-y-4'>
            <div>
              <label className='mb-1 block text-xs font-semibold text-slate-500'>
                Brief Introduction
              </label>
              <textarea
                {...register('introduction', { required: true })}
                placeholder='Summary of the event purpose...'
                className='w-full rounded-xl bg-slate-50 p-4 text-sm focus:ring-2 focus:ring-blue-500/20'
                rows={2}
              />
            </div>
            <div>
              <label className='mb-1 block text-xs font-semibold text-slate-500'>
                Event Agenda
              </label>
              <textarea
                {...register('content', { required: true })}
                placeholder='Detailed timeline and activities...'
                className='w-full rounded-xl bg-slate-50 p-4 text-sm focus:ring-2 focus:ring-blue-500/20'
                rows={4}
              />
            </div>
            <div>
              <label className='mb-1 block text-xs font-semibold text-slate-500'>
                Execution Plan
              </label>
              <textarea
                {...register('plan', { required: true })}
                placeholder='How will this event be organized?'
                className='w-full rounded-xl bg-slate-50 p-4 text-sm focus:ring-2 focus:ring-blue-500/20'
                rows={2}
              />
            </div>
          </div>
        </section>

        {/* SECTION 4: MEDIA & SIGNATURE */}
        <section className='space-y-6'>
          <div className='flex items-center justify-between border-b border-slate-100 pb-2'>
            <h2 className='text-lg font-semibold'>Media & Approval</h2>
            <label
              htmlFor='img-up'
              className='flex cursor-pointer items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-600 transition-colors hover:bg-blue-100'
            >
              <Camera size={16} /> Upload Photos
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

          <div className='grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-5'>
            {selectedImages.map((img, i) => (
              <div
                key={i}
                className='group relative aspect-square overflow-hidden rounded-xl border bg-slate-50 shadow-sm'
              >
                <img
                  src={img.preview}
                  className='h-full w-full object-cover transition-transform group-hover:scale-105'
                  alt='preview'
                />
                <button
                  type='button'
                  onClick={() => removeImage(i)}
                  className='absolute top-1 right-1 rounded-full bg-white/90 p-1.5 text-red-500 shadow-md hover:bg-red-50'
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>

          <div className='rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-6'>
            <p className='mb-4 text-center text-xs font-bold tracking-widest text-slate-400 uppercase'>
              Digital Signature Required
            </p>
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
          className='w-full rounded-2xl bg-blue-600 py-5 text-lg font-bold text-white shadow-xl shadow-blue-200 transition-all hover:-translate-y-1 hover:bg-blue-700 active:scale-[0.98] disabled:bg-slate-300 disabled:shadow-none'
        >
          {isSubmitting ? (
            <span className='flex items-center justify-center gap-2'>
              <svg
                className='h-5 w-5 animate-spin text-white'
                xmlns='http://www.w3.org/2000/svg'
                fill='none'
                viewBox='0 0 24 24'
              >
                <circle
                  className='opacity-25'
                  cx='12'
                  cy='12'
                  r='10'
                  stroke='currentColor'
                  strokeWidth='4'
                ></circle>
                <path
                  className='opacity-75'
                  fill='currentColor'
                  d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                ></path>
              </svg>
              SUBMITTING...
            </span>
          ) : (
            'SUBMIT PROPOSAL'
          )}
        </button>
      </form>
    </div>
  );
}
