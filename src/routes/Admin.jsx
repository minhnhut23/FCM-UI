import { lazy } from 'react';
import LandingPage from '../layouts/LandingPage';
import EventJoin from '../pages/Admin/Management/Event/EventJoin';

const ClubManage = lazy(
  () => import('../pages/Admin/Management/Club/ClubManage')
);
const EventManage = lazy(
  () => import('../pages/Admin/Management/Event/EventManage')
);
const EventManageDetail = lazy(
  () => import('../pages/Admin/Management/Event/EventDetail')
);
const StudentManage = lazy(
  () => import('../pages/Admin/Management/Student/StudentManage')
);
const AcceptClub = lazy(
  () => import('../pages/Admin/Management/Club/AcceptClub')
);
const EventDetail = lazy(() => import('../pages/Student/Event/EventDetail'));
const ReportManage = lazy(
  () => import('../pages/Admin/Management/Report/ReportManage')
);
const FeedbackManage = lazy(
  () => import('../pages/Admin/Management/Feedback/Event/FeedbackManage')
);
const DetailFeedbackManage = lazy(
  () => import('../pages/Admin/Management/Feedback/Event/DetailFeedbackManage')
);

export const adminRoutes = {
  path: '/management',
  element: <LandingPage />, // bọc toàn bộ route admin
  children: [
    { path: 'club', element: <ClubManage /> },
    { path: 'event', element: <EventManage /> },
    { path: 'event/detail', element: <EventManageDetail /> },
    { path: 'event/detail', element: <EventDetail /> },
    {
      path: 'event/join',
      element: <EventJoin />,
    },
    { path: 'student', element: <StudentManage /> },
    { path: 'acceptclub', element: <AcceptClub /> },

    {
      path: 'report',
      element: <ReportManage />,
    },
    {
      path: 'event/feedback',
      element: <FeedbackManage />,
    },
    {
      path: 'event/feedback/:id',
      element: <DetailFeedbackManage />,
    },
  ],
};
