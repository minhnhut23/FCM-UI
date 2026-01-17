import { MinusCircle, PlusCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { clubService } from '../../../services/clubService';

export default function OrganizerInputList({
  organizerIds,
  onAdd,
  onRemove,
  onChange,
  isFixed,
}) {
  const [clubs, setClubs] = useState([]);

  useEffect(() => {
    const loadClubs = async () => {
      const data = await clubService.fetchAllClubs();
      setClubs(data || []);
    };
    loadClubs();
  }, []);

  return (
    <div className='space-y-4 rounded-2xl p-6'>
      <div className='flex items-center justify-between'>
        <h3 className='text-sm font-bold text-slate-700 uppercase'>
          Organizers
        </h3>
        <button
          type='button'
          onClick={onAdd}
          className='flex items-center gap-1 text-sm font-bold text-blue-600'
        >
          <PlusCircle size={18} /> Add Co-organizer
        </button>
      </div>

      <div className='space-y-3'>
        {organizerIds.map((selectedId, index) => (
          <div key={index} className='flex items-center gap-3'>
            <span className='w-24 text-[10px] font-bold text-slate-400'>
              {index === 0 ? 'PRIMARY' : `CO-ORG ${index}`}
            </span>

            <select
              value={selectedId}
              disabled={index === 0 && isFixed} // KHÓA NẾU CÓ ID TỪ PARAM
              onChange={e => onChange(index, e.target.value)}
              className={`flex-1 rounded-xl p-4 text-sm shadow-sm outline-none ${
                index === 0 && isFixed
                  ? 'bg-slate-200 text-slate-500'
                  : 'bg-white'
              }`}
            >
              <option value=''>-- Select Club --</option>
              {clubs.map(c => (
                <option
                  key={c.id}
                  value={c.id}
                  disabled={organizerIds.includes(c.id) && c.id !== selectedId}
                >
                  {c.name}
                </option>
              ))}
            </select>

            {index > 0 && (
              <button
                type='button'
                onClick={() => onRemove(index)}
                className='text-red-400 hover:text-red-600'
              >
                <MinusCircle size={20} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
