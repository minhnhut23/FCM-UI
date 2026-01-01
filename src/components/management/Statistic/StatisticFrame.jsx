import { useEffect, useState } from 'react';
import StudentList from '../../../components/management/Statistic/StudentList';

export default function StatisticFrame({ list }) {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data - thay bằng API thực tế
  useEffect(() => {
    // Giả lập fetch data
    setTimeout(() => {
      setStudents([
        {
          id: '1',
          name: 'Nguyễn Văn A',
          studentId: 'CE000001',
          avatar: null,
          clubs: [
            { id: 'c1', name: 'CLB Nhật Bản', avatar: null },
            { id: 'c2', name: 'CLB Âm nhạc', avatar: null },
            { id: 'c3', name: 'CLB Thể thao', avatar: null },
          ],
        },
        {
          id: '2',
          name: 'Trần Thị B',
          studentId: 'CE000002',
          avatar: null,
          clubs: [{ id: 'c1', name: 'CLB Công nghệ', avatar: null }],
        },
        {
          id: '3',
          name: 'Lê Văn C',
          studentId: 'CE000003',
          avatar: null,
          clubs: [
            { id: 'c1', name: 'CLB Nhiếp ảnh', avatar: null },
            { id: 'c2', name: 'CLB Du lịch', avatar: null },
          ],
        },
        {
          id: '4',
          name: 'Phạm Thị D',
          studentId: 'CE000004',
          avatar: null,
          clubs: [], // Không tham gia CLB nào
        },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  return (
    <div className=''>
      <StudentList
        students={students}
        title={`Danh sách sinh viên tham gia ${list}`}
        dateRange='01/2025 - 04/2025'
        isLoading={isLoading}
        emptyMessage='Không có sinh viên nào'
      />
    </div>
  );
}
