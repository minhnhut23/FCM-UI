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

  // Fetch danh sách manager dựa trên cấu trúc JSON của bạn
  useEffect(() => {
    const fetchData = async () => {
      try {
        const managers = await clubService.getManagerMembers(clubId);
        const initialRows = managers.map(m => ({
          uniqueRowId: m.id, // ID của bản ghi thành viên hiện tại
          roleName: m.clubRole, // Field "clubRole" từ JSON của bạn
          roleId: m.clubRoleId, // Field "clubRoleId" từ JSON của bạn
          currentMemberName: m.name,
          currentMemberCode: m.code,
          // Dữ liệu cho người kế nhiệm
          newMemberId: '',
          newName: '',
          newCode: '',
          searchTerm: '',
          results: [],
        }));
        setRows(initialRows);
      } catch (err) {
        console.error('Fetch managers error:', err);
      }
    };
    fetchData();
  }, [clubId]);

  const handleSearch = async (rowId, term) => {
    setRows(prev =>
      prev.map(r => (r.uniqueRowId === rowId ? { ...r, searchTerm: term } : r))
    );
    if (term.length < 2) return;

    try {
      // Tìm kiếm trong toàn bộ thành viên CLB để chọn người mới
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
              newMemberId: m.id,
              newName: m.name,
              newCode: m.code,
              searchTerm: '',
              results: [],
            }
          : r
      )
    );
  };

  const handleSubmit = async e => {
    e.preventDefault();

    const changes = rows.filter(r => r.newMemberId);
    if (changes.length === 0) return alert('No changes selected.');

    const canvas = signaturePadRef.current;
    if (!signatureAvailable || !canvas) {
      showTemporaryMessage('President signature is required.');
      return;
    }

    setLoading(true);
    const signatureBase64 = canvas.toDataURL('image/png');
    const signatureFile = dataURLtoFile(signatureBase64, 'signature.png');

    const formData = new FormData();
    const payload = {
      // Gửi mảng các thay đổi: ai sẽ nhận RoleId nào
      details: changes.map(r => ({
        memberId: r.newMemberId,
        newRoleId: r.roleId,
      })),
    };

    formData.append(
      'data',
      new Blob([JSON.stringify(payload)], { type: 'application/json' })
    );
    formData.append('signatureFile', signatureFile);

    try {
      await clubService.createMemberUpdateRequest(clubId, formData);
      showTemporaryMessage('Request submitted successfully!');
      setTimeout(() => navigate(`/club/${clubId}/member`), 2000);
    } catch (err) {
      console.error('Submit error:', err);
      alert('Failed: ' + (err.response?.data?.message || 'Server Error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='mx-auto max-w-4xl p-8 text-gray-800'>
      <BackButton />
      <div className='m-4 flex items-end justify-between pb-2'>
        <h1 className='text-xl font-bold tracking-tighter'>
          Management Position Update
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
              <tr
                key={row.uniqueRowId}
                className='border-b border-gray-100 hover:bg-gray-50/50'
              >
                {/* 1. Tên Role từ clubRole */}
                <td className='py-4 text-sm font-bold text-gray-700 uppercase'>
                  {row.roleName}
                </td>

                {/* 2. Người sở hữu hiện tại */}
                <td className='py-4'>
                  <div className='text-sm font-medium'>
                    {row.currentMemberName}
                  </div>
                  <div className='text-xs text-gray-400'>
                    {row.currentMemberCode}
                  </div>
                </td>

                {/* 3. Ô tìm kiếm người mới */}
                <td className='py-4 pr-4'>
                  {row.newMemberId ? (
                    <div className='flex items-center gap-2 text-sm font-bold text-blue-600'>
                      {row.newName}
                      <span className='text-xs font-normal text-gray-400'>
                        [{row.newCode}]
                      </span>
                      <button
                        type='button'
                        onClick={() =>
                          selectMember(row.uniqueRowId, {
                            id: '',
                            name: '',
                            code: '',
                          })
                        }
                        className='ml-1 text-red-500 hover:text-red-700'
                      >
                        &times;
                      </button>
                    </div>
                  ) : (
                    <div className='relative'>
                      <input
                        type='text'
                        placeholder='Search member name/code...'
                        className='w-full border-b border-gray-200 bg-transparent p-1 text-sm transition-colors outline-none focus:border-black'
                        value={row.searchTerm}
                        onChange={e =>
                          handleSearch(row.uniqueRowId, e.target.value)
                        }
                      />
                      {row.results.length > 0 && (
                        <div className='absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md border border-gray-100 bg-white shadow-lg'>
                          {row.results.map(m => (
                            <div
                              key={m.id}
                              onClick={() => selectMember(row.uniqueRowId, m)}
                              className='cursor-pointer border-b border-gray-50 p-2 text-sm last:border-0 hover:bg-orange-50'
                            >
                              <span className='font-bold'>{m.name}</span>{' '}
                              <span className='text-xs text-gray-400'>
                                ({m.code})
                              </span>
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

        <div className='mt-10'>
          <SignaturePad
            signatureCanvasRef={signaturePadRef}
            onSignatureChange={setSignatureAvailable}
            onSuccessMessage={showTemporaryMessage}
          />
        </div>

        {successMessage && (
          <div className='animate-in fade-in slide-in-from-bottom-4 fixed right-4 bottom-4 z-50 flex items-center rounded-xl bg-green-500 px-4 py-3 text-white shadow-xl'>
            <CheckCircle className='mr-2' size={20} />
            {successMessage}
          </div>
        )}

        <div className='flex justify-end pt-8'>
          <button
            type='submit'
            disabled={loading}
            className='min-w-[160px] rounded-lg bg-orange-600 px-6 py-3 font-bold text-white shadow-md transition-all hover:bg-orange-700 hover:shadow-lg disabled:cursor-not-allowed disabled:bg-gray-400'
          >
            {loading ? 'Submitting...' : 'SUBMIT REQUEST'}
          </button>
        </div>
      </form>
    </div>
  );
}
