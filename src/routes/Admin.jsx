import { lazy } from 'react';
import { AdminRoutes } from '../components/auth/AdminRoute';

const Statistic = lazy(() => import('../pages/Admin/Statistic/Statistic'));
const ClubManage = lazy(
  () => import('../pages/Admin/Management/Club/ClubManage')
);
const EventManage = lazy(
  () => import('../pages/Admin/Management/Event/EventManage')
);
const EventDetail = lazy(
  () => import('../pages/Admin/Management/Event/EventDetail')
);
const EventJoin = lazy(
  () => import('../pages/Admin/Management/Event/EventJoin')
);
const CheckAttend = lazy(
  () => import('../pages/Admin/Management/Event/CheckAttend')
);
const StudentManage = lazy(
  () => import('../pages/Admin/Management/Student/StudentManage')
);
const AcceptClub = lazy(
  () => import('../pages/Admin/Management/Club/AcceptClub')
);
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
  element: <AdminRoutes />,
  children: [
    { path: 'club', element: <ClubManage /> },
    { path: 'event', element: <EventManage /> },
    { path: 'event/detail/:id', element: <EventDetail /> },
    { path: 'event/:id/checkattend', element: <CheckAttend /> },
    {
      path: 'event/join',
      element: <EventJoin />,
    },
    { path: 'student', element: <StudentManage /> },
    { path: 'club/create/:id', element: <AcceptClub /> },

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
    {
      path: 'statistic',
      element: <Statistic />,
    },
  ],
};
