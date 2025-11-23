import { lazy, useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';

import { useAuth } from './hooks/useAuth';
import LandingPage from './layouts/LandingPage';

const Home = lazy(() => import('./pages/Student/Home.jsx'));
const AuthCallback = lazy(() => import('./pages/AuthCallback'));
const ExploreStd = lazy(() => import('./pages/Student/Explore/ExploreStd'));
const ExploreClb = lazy(() => import('./pages/Student/Explore/ExploreClb'));
const Event = lazy(() => import('./pages/Student/Event/Event'));
const StudentManage = lazy(
  () => import('./pages/Admin/Management/Student/StudentManage')
);
const ClubManage = lazy(
  () => import('./pages/Admin/Management/Club/ClubManage')
);
const EventManage = lazy(
  () => import('./pages/Admin/Management/Event/EventManage')
);
const EventManageDetail = lazy(
  () => import('./pages/Admin/Management/Event/EventDetail')
);
const EventJoin = lazy(
  () => import('./pages/Admin/Management/Event/EventJoin')
);
const EventDetail = lazy(() => import('./pages/Student/Event/EventDetail'));
const ProfileStd = lazy(() => import('./pages/Student/ProfileStd'));
const CreateClub = lazy(() => import('./components/Form/CreateClub'));
const AcceptClub = lazy(
  () => import('./pages/Admin/Management/Club/AcceptClub')
);
const StdClubsState = lazy(() => import('./pages/Student/StdClubsState'));
const ReportManage = lazy(
  () => import('./pages/Admin/Management/Report/ReportManage')
);
const FeedbackManage = lazy(
  () => import('./pages/Admin/Management/Feedback/FeedbackManage')
);
const DetailFeedbackManage = lazy(
  () => import('./pages/Admin/Management/Feedback/DetailFeedbackManage')
);

const router = createBrowserRouter([
  {
    path: '/auth/callback',
    element: <AuthCallback />,
  },
  {
    path: '/', // layout chung cho student
    element: <LandingPage />,
    children: [
      {
        index: true, // = "/"
        element: <Home />,
      },
      {
        path: '/explore', // = "/explore"
        element: <ExploreStd />,
      },
      {
        path: '/explore/clbpage', // = "/explore/clbpage" sẽ thay bằng id của trang
        element: <ExploreClb />,
      },
      {
        path: '/management/club', // = "/explore/clbpage" sẽ thay bằng id của trang
        element: <ClubManage />,
      },
      {
        path: '/management/event', // = "/explore/clbpage" sẽ thay bằng id của trang
        element: <EventManage />,
      },
      {
        path: '/management/event/detail', // = "/explore/clbpage" sẽ thay bằng id của trang
        element: <EventManageDetail />,
      },
      {
        path: '/management/student', // = "/explore/clbpage" sẽ thay bằng id của trang
        element: <StudentManage />,
      },
      {
        path: '/profile', // = "/explore/clbpage" sẽ thay bằng id của trang
        element: <ProfileStd />,
      },
      {
        path: '/form/createclub',
        element: <CreateClub />,
      },
      {
        path: '/form/acceptclub',
        element: <AcceptClub />,
      },
      {
        path: '/stdclb',
        element: <StdClubsState />,
      },
      {
        path: '/event',
        element: <Event />,
      },
      {
        path: '/event/evtdetail',
        element: <EventDetail />,
      },
      {
        path: '/management/event/join',
        element: <EventJoin />,
      },
      {
        path: '/management/report',
        element: <ReportManage />,
      },
      {
        path: '/management/event/feedback',
        element: <FeedbackManage />,
      },
      {
        path: '/management/event/feedback/:id',
        element: <DetailFeedbackManage />,
      },
    ],
  },
]);

export default function App() {
  const { token, refetchUser } = useAuth();

  useEffect(() => {
    if (token) {
      refetchUser();
    }
  }, [token, refetchUser]);

  return <RouterProvider router={router} />;
}
