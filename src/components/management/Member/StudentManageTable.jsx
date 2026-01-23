import { useEffect, useState } from 'react';
import { IoPerson } from 'react-icons/io5';
import { useNavigate } from 'react-router';
import { userService } from '../../../services/userService'; // Giả sử service của bạn ở đây

export default function StudentManageTable({ student }) {
  // Nhận studentId thay vì object student thô
  const navigate = useNavigate();
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudentDetail = async () => {
      try {
        setLoading(true);
        // Gọi API lấy chi tiết user
        const response = await userService.getUserById(student.id);
        setStudentData(response);
      } catch (error) {
        console.error('Error fetching student detail:', error);
      } finally {
        setLoading(false);
      }
    };

    if (student) {
      fetchStudentDetail();
    }
  }, [student]);

  if (loading)
    return (
      <div className='h-20 w-54 animate-pulse rounded-lg bg-gray-100'></div>
    );
  if (!studentData) return null;

  return (
    <div
      className='flex w-54 cursor-pointer items-center gap-3 rounded-lg border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md'
      onClick={() => navigate(`/profile/${studentData.id}`)}
    >
      {studentData?.avatarURL ? (
        <img
          src={studentData.avatarURL}
          alt='Avatar'
          className='h-10 w-10 rounded-full border border-black object-cover'
        />
      ) : (
        <div className='flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-gray-500 bg-gray-50'>
          <IoPerson className='mt-1 h-10 w-10 translate-y-1 text-gray-700' />
        </div>
      )}

      <div className='flex flex-col'>
        <p className='text-sm leading-tight font-semibold text-gray-900'>
          {studentData.name || 'Unknown Student'}
        </p>
        <span className='text-xs text-gray-500'>
          {studentData.code || studentData.username || 'No Code'}
        </span>
      </div>
    </div>
  );
}
