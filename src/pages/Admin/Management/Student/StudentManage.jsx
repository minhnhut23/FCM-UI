<<<<<<< HEAD
import { useCallback, useEffect, useState } from 'react'; // 💡 Thêm useEffect
import PaginationComponent from '../../../../components/common/Frame/AttachedItem/PaginationComponent';
=======
import { useState } from 'react';
import PaginationComponent from '../../../../components/common/PaginationComponent';
>>>>>>> 1268676814dfd0bc95b2d47d681ec3e1edc2a5fa
import StudentManageTable from '../../../../components/management/Member/StudentManageTable';

// Import thư viện xlsx (Nếu đã cài đặt)
import { saveAs } from 'file-saver';
import { Download, FilePlus2, Upload, X } from 'lucide-react';
import { authService } from '../../../../services/authService';

// Component Modal Import giữ nguyên
const ImportModal = ({ isOpen, onClose, onImportSubmit }) => {
  // ... (code Modal giữ nguyên) ...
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
          Please select an Excel file (.xlsx or .csv) that follows the
          prescribed template.
        </p>
        <input
          type='file'
          accept='.xlsx, .xls, .csv'
          onChange={handleFileChange}
          className='mb-4 w-full rounded-lg border p-2'
        />
        {file && (
          <p className='mb-4 text-sm text-gray-700'>
            Selected file: **{file.name}**
          </p>
        )}

        <div className='flex justify-end gap-3'>
          <button
            onClick={onClose}
            className='rounded-lg bg-gray-300 px-4 py-2 text-gray-800 hover:bg-gray-400'
          >
            Cancel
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
  // 💡 CẬP NHẬT STATE
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(0); // API dùng page 0-indexed
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  const [itemsPerPage] = useState(36); // Cố định itemsPerPage
  const [isLoading, setIsLoading] = useState(true); // Thêm state loading

  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  // =========================================================
  // LOGIC FETCH LIST (Tải danh sách)
  // =========================================================

  const fetchStudentList = useCallback(async (currentPage, pageSize) => {
    setIsLoading(true);
    try {
      // Gọi API /users/all
      const response = await authService.findAllUsers(
        currentPage,
        pageSize,
        'student'
      );

      // Cập nhật state từ phản hồi API
      setStudents(response.content || []);
      setTotalPages(response.totalPages || 1);
      setTotalElements(response.totalElements || 0);
    } catch (error) {
      console.error('Error fetching student list:', error);
      alert('Lỗi khi tải danh sách sinh viên.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // EFFECT: Tải danh sách khi component mount HOẶC page thay đổi
  useEffect(() => {
    fetchStudentList(page, itemsPerPage);
  }, [page, itemsPerPage, fetchStudentList]);
  // fetchStudentList là dependency vì nó là useCallback

  // =========================================================
  // LOGIC EXPORT (Tải file từ Backend)
  // =========================================================

  const downloadFile = (data, fileName) => {
    const blob = new Blob([data], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    saveAs(blob, fileName);
  };

  const handleExport = useCallback(async (isTemplate = false) => {
    try {
      let response;
      let fileName;

      if (isTemplate) {
        // Tải template
        response = await authService.exportStudentTemplate();
        fileName = 'student_template.xlsx';
      } else {
        // Tải toàn bộ dữ liệu
        response = await authService.exportStudents();
        fileName = 'student_data_export.xlsx';
      }

      // response.data là arraybuffer do config responseType
      downloadFile(response.data, fileName);
      alert(`Tải file ${fileName} thành công.`);
    } catch (err) {
      console.error('❌ Export error:', err);
      alert('Lỗi khi tải file. Vui lòng thử lại.');
    }
  }, []);

  // =========================================================
  //  LOGIC IMPORT (Gửi file lên Backend)
  // =========================================================

  const handleFileImport = useCallback(
    async file => {
      try {
        // 🔥 Gửi file lên backend
        const result = await authService.importStudents(file);

        console.log('📥 Backend trả về:', result);

        // Gán dữ liệu vào UI và RELOAD trang đầu tiên để thấy dữ liệu mới
        alert(
          `Import thành công! Backend trả về ${result.length || 'một số'} sinh viên.`
        );

        // Quay lại trang 0 và tải lại danh sách
        setPage(0);
        await fetchStudentList(0, itemsPerPage);

        setIsImportModalOpen(false);
      } catch (err) {
        console.error('❌ Import error:', err);
        alert(
          'Lỗi khi import file. Vui lòng thử lại. Đảm bảo file đúng định dạng mẫu.'
        );
      }
    },
    [fetchStudentList, itemsPerPage]
  ); // Thêm fetchStudentList vào dependency

  // Xử lý khi phân trang thay đổi (chuyển từ page 1-indexed của UI sang page 0-indexed của API)
  const handlePageChange = newPage => {
    // newPage là 1-indexed, setPage là 0-indexed
    setPage(newPage - 1);
  };

  if (isLoading && students.length === 0) {
    return (
      <div className='p-8 text-center text-xl text-gray-500'>
        Đang tải danh sách sinh viên...
      </div>
    );
  }

  return (
    <div className='p-4'>
      {/* Header, Search, Buttons... */}
      <div className='mb-3 flex items-center justify-between px-2 py-3'>
        <h1 className='text-2xl font-semibold'>
          Student List ({totalElements})
        </h1>{' '}
        {/* 💡 Hiển thị tổng số */}
        <div className='flex gap-2'>
          {/* Nút Export template */}
          <button
            onClick={() => handleExport(true)}
            className='flex items-center rounded-lg bg-gray-200 px-3 py-1 text-sm hover:bg-gray-300'
          >
            <Download size={14} className='mr-1' /> Export template
          </button>
          {/* Nút Export Data */}
          <button
            onClick={() => handleExport(false)}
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

      {/* Search (Giữ nguyên) */}
      <div className='flex items-center gap-2 px-2'>
        <input
          type='text'
          placeholder='Search..'
          className='flex-1 rounded-full border px-3 py-1'
        />
      </div>

      {/* Pagination */}
      <PaginationComponent
        page={page + 1} // 💡 Hiển thị page 1-indexed
        totalPages={totalPages}
        onPageChange={handlePageChange} // 💡 Sử dụng hàm mới
      />

      {/* Cards grid */}
<<<<<<< HEAD
      <div className='grid grid-cols-1 justify-items-center gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'>
        {students.map(
          (
            student // 💡 Dùng students (đã là dữ liệu của trang hiện tại)
          ) => (
            <StudentManageTable key={student.id} student={student} />
=======
      <div className='grid grid-cols-1 justify-items-center gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
        {currentStudents.map(student => (
          <StudentManageTable key={student.id} student={student} />
        ))}
        {/* Add placeholders to maintain consistent grid spacing */}
        {Array.from({ length: itemsPerPage - currentStudents.length }).map(
          (_, index) => (
            <div key={`placeholder-${index}`} className='h-12 w-12'></div>
>>>>>>> 1268676814dfd0bc95b2d47d681ec3e1edc2a5fa
          )
        )}
      </div>

      {/* Pagination: use your reusable component */}
      <PaginationComponent
        page={page + 1} // 💡 Hiển thị page 1-indexed
        totalPages={totalPages}
        onPageChange={handlePageChange} // 💡 Sử dụng hàm mới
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
