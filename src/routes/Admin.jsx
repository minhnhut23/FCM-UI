import { lazy } from 'react';
import { AdminRoutes } from '../components/auth/AdminRoute';
import ClubReportDetail from '../pages/Admin/Application/ClubReportDetail';
import ListApplication from '../pages/Admin/Application/ListApplication';
import CreateEvent from '../pages/Student/Event/CreateEvent';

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
const CheckAttend = lazy(
  () => import('../pages/Admin/Management/Event/CheckAttend')
);
const StudentManage = lazy(
  () => import('../pages/Admin/Management/Student/StudentManage')
);
const AcceptClub = lazy(
  () => import('../pages/Admin/Management/Club/AcceptClub')
);
const AcceptUpdateClub = lazy(
  () => import('../pages/Admin/Management/Club/AcceptUpdateClub')
);
const AcceptUpdateMember = lazy(
  () => import('../pages/Admin/Management/Club/AcceptUpdateMember')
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
    { path: 'form/createevt', element: <CreateEvent /> },
    { path: 'club/list/application', element: <ListApplication /> },
    {
      path: 'application/detail/:formId/:userId',
      element: <ClubReportDetail />,
    },
    { path: 'event/:id/checkattend', element: <CheckAttend /> },

    { path: 'student', element: <StudentManage /> },
    { path: 'club/create/:id', element: <AcceptClub /> },
    {
      path: 'club/update-request/:id',
      element: <AcceptUpdateClub />,
    },
    {
      path: 'club/member-update-request/:id',
      element: <AcceptUpdateMember />,
    },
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
