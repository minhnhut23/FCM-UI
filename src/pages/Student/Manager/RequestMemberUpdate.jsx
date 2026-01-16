import { CheckCircle } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';
import SignaturePad from '../../../components/form/CreateClub/SignaturePad';
import { clubService } from '../../../services/clubService';

export default function RequestMemberUpdate() {
  const { id: clubId } = useParams();
  const navigate = useNavigate();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const signaturePadRef = useRef(null);
  const [signatureAvailable, setSignatureAvailable] = useState(false);

  const showTemporaryMessage = useCallback(message => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 5000);
  }, []);

  const dataURLtoFile = (dataurl, filename) => {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) u8arr[n] = bstr.charCodeAt(n);
    return new File([u8arr], filename, { type: mime });
  };

  useEffect(() => {
    const fetchManagers = async () => {
      try {
        const managers = await clubService.getManagerMembers(clubId);
        setRows(
          managers.map(m => ({
            uniqueRowId: m.id, // Current member ID
            roleName: m.clubRole,
            roleId: m.clubRoleId,
            currentMemberName: m.name,
            currentMemberCode: m.code,
            newMemberId: null, // Default to null for unchanged roles
            newName: '',
            newCode: '',
            searchTerm: '',
            results: [],
          }))
        );
      } catch (err) {
        console.error('Fetch managers error:', err);
      }
    };
    fetchManagers();
  }, [clubId]);

  const handleSearch = async (rowId, term) => {
    setRows(prev =>
      prev.map(r => (r.uniqueRowId === rowId ? { ...r, searchTerm: term } : r))
    );
    if (term.length < 2) return;

    try {
      const res = await clubService.fetchClubMembers(clubId, 0, 20);
      const members = res.content || res;
      const filtered = members.filter(
        m =>
          (m.name.toLowerCase().includes(term.toLowerCase()) ||
            m.code.toLowerCase().includes(term.toLowerCase())) &&
          m.status === 'ACTIVE'
      );
      setRows(prev =>
        prev.map(r =>
          r.uniqueRowId === rowId ? { ...r, results: filtered } : r
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const selectMember = (rowId, m) => {
    setRows(prev =>
      prev.map(r =>
        r.uniqueRowId === rowId
          ? {
              ...r,
              newMemberId: m.id || null,
              newName: m.name || '',
              newCode: m.code || '',
              searchTerm: '',
              results: [],
            }
          : r
      )
    );
  };

  const handleSubmit = async e => {
    e.preventDefault();

    // Check if at least one person is actually being changed
    const hasAnyChange = rows.some(r => r.newMemberId !== null);
    if (!hasAnyChange) return alert('Please select at least one replacement.');

    if (!signatureAvailable || !signaturePadRef.current) {
      showTemporaryMessage('Signature is required.');
      return;
    }

    setLoading(true);

    try {
      const signatureFile = dataURLtoFile(
        signaturePadRef.current.toDataURL('image/png'),
        'signature.png'
      );

      // SEND FULL LIST: Unchanged roles will have newMemberId as null
      const membersArray = rows.map(r => ({
        roleId: r.roleId,
        oldMemberId: r.uniqueRowId,
        newMemberId: r.newMemberId,
      }));

      // Create FormData - This ensures multipart/form-data transmission
      const formData = new FormData();
      formData.append('members', JSON.stringify(membersArray));
      formData.append('signatureFile', signatureFile);

      // DEBUG: View FormData content
      console.log('--- Payload Debug ---');
      for (const [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }

      await clubService.createMemberUpdateRequest(clubId, formData);

      showTemporaryMessage('Request submitted successfully!');
      setTimeout(() => navigate(`/club/${clubId}/member`), 2000);
    } catch (err) {
      console.error('Submit error:', err);
      alert(
        'Failed: ' + (err.response?.data?.message || 'Server connection error')
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='mx-auto max-w-4xl p-8 text-gray-800'>
      <BackButton />
      <div className='m-4 flex items-end justify-between pb-2'>
        <h1 className='text-xl font-bold tracking-tighter'>
          Management Update Request
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        <table className='mb-6 w-full border-collapse'>
          <thead>
            <tr className='border-b border-gray-300 text-left text-xs text-gray-500 uppercase'>
              <th className='w-1/4 py-3'>Position</th>
              <th className='w-1/3 py-3'>Current Holder</th>
              <th className='w-1/3 py-3'>New Successor</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.uniqueRowId} className='border-b border-gray-100'>
                <td className='py-4 text-sm font-bold text-gray-700 uppercase'>
                  {row.roleName?.replace(/_/g, ' ')}
                </td>
                <td className='py-4'>
                  <div className='text-sm font-medium'>
                    {row.currentMemberName}
                  </div>
                  <div className='text-xs text-gray-400'>
                    [{row.currentMemberCode}]
                  </div>
                </td>
                <td className='py-4 pr-4'>
                  {row.newMemberId ? (
                    <div className='flex items-center gap-2 rounded bg-blue-50 p-2 text-sm font-bold text-blue-600'>
                      {row.newName}
                      <span className='text-xs font-normal text-gray-400'>
                        [{row.newCode}]
                      </span>
                      <button
                        type='button'
                        onClick={() =>
                          selectMember(row.uniqueRowId, {
                            id: null,
                            name: '',
                            code: '',
                          })
                        }
                        className='ml-auto text-red-500 hover:text-red-700'
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <div className='relative'>
                      <input
                        type='text'
                        placeholder='Search name or ID...'
                        className='w-full border-b border-gray-200 bg-transparent p-1 text-sm transition-all outline-none focus:border-orange-500'
                        value={row.searchTerm}
                        onChange={e =>
                          handleSearch(row.uniqueRowId, e.target.value)
                        }
                        autoComplete='off'
                      />
                      {row.results.length > 0 && (
                        <div className='absolute z-10 mt-1 max-h-48 w-full overflow-y-auto rounded-md border border-gray-100 bg-white shadow-xl'>
                          {row.results.map(m => (
                            <div
                              key={m.id}
                              onClick={() => selectMember(row.uniqueRowId, m)}
                              className='cursor-pointer border-b border-gray-50 p-2 text-sm hover:bg-orange-50'
                            >
                              <div className='font-bold'>{m.name}</div>
                              <div className='text-xs text-gray-400'>
                                {m.code}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className='mt-8 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4'>
          <SignaturePad
            signatureCanvasRef={signaturePadRef}
            onSignatureChange={setSignatureAvailable}
            onSuccessMessage={showTemporaryMessage}
          />
        </div>

        <div className='flex justify-end pt-8'>
          <button
            type='submit'
            disabled={loading}
            className='min-w-[180px] rounded-lg bg-orange-600 px-6 py-3 font-bold text-white shadow-md transition-all hover:bg-orange-700 disabled:bg-gray-400'
          >
            {loading ? 'SENDING...' : 'SUBMIT REQUEST'}
          </button>
        </div>
      </form>

      {successMessage && (
        <div className='fixed right-4 bottom-4 z-50 flex animate-bounce items-center rounded-xl bg-green-500 px-4 py-3 text-white shadow-xl'>
          <CheckCircle className='mr-2' size={20} />
          {successMessage}
        </div>
      )}
    </div>
  );
}
