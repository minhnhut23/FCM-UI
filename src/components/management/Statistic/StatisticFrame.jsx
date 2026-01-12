// StatisticFrame.jsx
import { useEffect, useState } from 'react';
import { statisticService } from '../../../services/statisticService';
import StudentList from './StudentList';
export default function StatisticFrame() {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);

  // Quản lý ngày và trang tại đây để đồng bộ
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-01-12');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchStudentStatistics = async () => {
      try {
        setIsLoading(true);
        // QUAN TRỌNG: Phải truyền tham số vào hàm này
        const response = await statisticService.getAllUsersStatistics(
          startDate,
          endDate,
          page - 1, // API thường dùng base-0
          10
        );

        const mappedData = response.content.map(item => ({
          id: item.userId,
          name: item.name,
          studentId: item.code,
          clubs: item.memberStatistics.map(club => ({
            id: club.clubId,
            name: club.clubName,
          })),
          events: item.eventStatistics.eventsJoined.map(event => ({
            id: event.id || event.eventId,
            name: event.name || event.eventName,
          })),
        }));

        setStudents(mappedData);
        setTotalPages(response.totalPages || 1);
      } catch (error) {
        console.error('Error fetching statistics:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStudentStatistics();
  }, [startDate, endDate, page]); // Gọi lại khi đổi ngày hoặc đổi trang
  return (
    <div className=''>
      <StudentList
        students={students}
        isLoading={isLoading}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        page={page}
        setPage={setPage}
        totalPages={totalPages}
      />
    </div>
  );
}
