// StatisticFrame.jsx
import { useEffect, useState } from 'react';
import StudentList from './StudentList';
export default function StatisticFrame() {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setStudents([
        {
          id: '1',
          name: 'Nguyễn Văn A',
          studentId: 'CE170001',
          avatar: null,
          // Cột 2: Các CLB
          clubs: [
            { id: 'c1', name: 'CLB Nhật Bản' },
            { id: 'c2', name: 'CLB Âm nhạc' },
          ],
          // Cột 3: Các Sự kiện
          events: [
            { id: 'e1', name: 'FPT Show' },
            { id: 'e2', name: 'Tech Workshop' },
          ],
        },
        {
          id: '2',
          name: 'Trần Thị B',
          studentId: 'CE170002',
          avatar: null,
          clubs: [{ id: 'c1', name: 'CLB Công nghệ' }],
          events: [], // Không tham gia sự kiện nào
        },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  return (
    <div className='p-4'>
      <StudentList
        students={students}
        isLoading={isLoading}
        title='Thống kê hoạt động sinh viên'
      />
    </div>
  );
}
