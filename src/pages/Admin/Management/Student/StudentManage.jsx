import { useCallback, useState } from 'react';
import PaginationComponent from '../../../../components/common/Frame/PaginationComponent';
import StudentManageTable from '../../../../components/management/Member/StudentManageTable';

// Import thư viện xlsx (Nếu đã cài đặt)
import { saveAs } from 'file-saver';
import { Download, FilePlus2, Upload, X } from 'lucide-react';
import * as XLSX from 'xlsx/xlsx.mjs';
import { authService } from '../../../../services/authService';

// Component Modal Import đơn giản
const ImportModal = ({ isOpen, onClose, onImportSubmit }) => {
  const [file, setFile] = useState(null);

  const handleFileChange = e => {
    setFile(e.target.files ? e.target.files[0] : null);
  };

  const handleSubmit = () => {
    if (file) {
      onImportSubmit(file);
    } else {
      alert('Vui lòng chọn file Excel.');
    }
    setFile(null);
  };

  if (!isOpen) return null;

  return (
    <div className='bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black'>
      <div className='w-full max-w-md rounded-lg bg-white p-6 shadow-xl'>
        <div className='mb-4 flex items-center justify-between'>
          <h2 className='flex items-center text-xl font-bold'>
            <Upload className='mr-2' size={20} /> Import Student Data
          </h2>
          <button
            onClick={onClose}
            className='text-gray-500 hover:text-gray-800'
          >
            <X size={24} />
          </button>
        </div>
        <p className='mb-4 text-sm text-gray-600'>
          Vui lòng chọn file Excel (.xlsx hoặc .csv) theo mẫu quy định.
        </p>
        <input
          type='file'
          accept='.xlsx, .xls, .csv'
          onChange={handleFileChange}
          className='mb-4 w-full rounded-lg border p-2'
        />
        {file && (
          <p className='mb-4 text-sm text-gray-700'>
            File đã chọn: **{file.name}**
          </p>
        )}

        <div className='flex justify-end gap-3'>
          <button
            onClick={onClose}
            className='rounded-lg bg-gray-300 px-4 py-2 text-gray-800 hover:bg-gray-400'
          >
            Hủy
          </button>
          <button
            onClick={handleSubmit}
            disabled={!file}
            className='rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-gray-400'
          >
            Import
          </button>
        </div>
      </div>
    </div>
  );
};

export default function StudentManage() {
  // Create fake data (replace with API data if needed)
  const [students, setStudents] = useState([]);

  // local state for page
  const [page, setPage] = useState(1);
  const itemsPerPage = 36;

  // 💡 STATE MỚI: Quản lý Modal Import
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  // --- Pagination logic ---
  const totalPages = Math.ceil(students.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentStudents = students.slice(start, start + itemsPerPage);
  // --- end pagination logic ---

  // =========================================================
  //               💡 LOGIC EXPORT
  // =========================================================

  const handleExport = useCallback(
    (allData = students, isTemplate = false) => {
      let dataToExport;
      let fileName;

      if (isTemplate) {
        // Xuất file mẫu (chỉ gồm header)
        dataToExport = [
          {
            code: 'Mã sinh viên',
            name: 'Tên sinh viên',
            email: 'Email',
            major: 'Chuyên ngành',
          },
        ];
        fileName = 'student_template.xlsx';
      } else {
        // Xuất toàn bộ dữ liệu hiện có
        dataToExport = allData.map(s => ({
          code: s.code,
          name: s.name,
          email: s.email,
          major: s.major,
        }));
        fileName = 'student_data_export.xlsx';
      }

      // Tạo workbook và sheet
      const ws = XLSX.utils.json_to_sheet(dataToExport);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Students');

      // Ghi ra file buffer và tải xuống
      const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      const blob = new Blob([wbout], { type: 'application/octet-stream' });
      saveAs(blob, fileName);
      console.log(`Exported ${isTemplate ? 'Template' : 'Data'} successfully.`);
    },
    [students]
  );

  // =========================================================
  //               💡 LOGIC IMPORT
  // =========================================================

  const handleFileImport = useCallback(async file => {
    try {
      // 🔥 Gửi file lên backend
      const result = await authService.importStudents(file);

      console.log('📥 Backend trả về:', result);

      // result.students hoặc result.data tùy backend trả về
      const importedList = result.students || result.data || [];

      // Gán dữ liệu vào UI
      setStudents(importedList);

      alert(
        `Import thành công! Backend trả về ${importedList.length} sinh viên.`
      );

      setIsImportModalOpen(false);
    } catch (err) {
      console.error('❌ Import error:', err);
      alert('Lỗi khi import file. Vui lòng thử lại.');
    }
  }, []);

  return (
    <div className='p-4'>
      {/* Header, Search, Buttons... */}
      <div className='mb-3 flex items-center justify-between px-2 py-3'>
        <h1 className='text-2xl font-semibold'>Student List</h1>
        <div className='flex gap-2'>
          {/* Nút Export template */}
          <button
            onClick={() => handleExport(null, true)}
            className='flex items-center rounded-lg bg-gray-200 px-3 py-1 text-sm hover:bg-gray-300'
          >
            <Download size={14} className='mr-1' /> Export template
          </button>
          {/* Nút Export Data */}
          <button
            onClick={() => handleExport(students, false)}
            className='flex items-center rounded-lg bg-gray-200 px-3 py-1 text-sm hover:bg-gray-300'
          >
            <Download size={14} className='mr-1' /> Export Data
          </button>
          {/* Nút Import */}
          <button
            onClick={() => setIsImportModalOpen(true)}
            className='flex items-center rounded-lg bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700'
          >
            <FilePlus2 size={14} className='mr-1' /> Import
          </button>
        </div>
      </div>

      {/* Search */}
      <div className='flex items-center gap-2 px-2'>
        <input
          type='text'
          placeholder='Search..'
          className='flex-1 rounded-full border px-3 py-1'
        />
      </div>

      {/* Pagination */}
      <PaginationComponent
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {/* Cards grid */}
      <div className='grid grid-cols-1 justify-items-center gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'>
        {currentStudents.map(student => (
          <StudentManageTable key={student.id} student={student} />
        ))}
        {/* Add placeholders to maintain consistent grid spacing */}
        {Array.from({ length: itemsPerPage - currentStudents.length }).map(
          (_, index) => (
            <div key={`placeholder-${index}`} className='h-12 w-12'></div>
          )
        )}
      </div>

      {/* Pagination: use your reusable component */}
      <PaginationComponent
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {/* 💡 MODAL IMPORT */}
      <ImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImportSubmit={handleFileImport}
      />
    </div>
  );
}
