import { lazy, useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';

import { useAuth } from './hooks/useAuth';
import LandingPage from './layouts/LandingPage';

const Home = lazy(() => import('./pages/Student/Home.jsx'));
const AuthCallback = lazy(() => import('./pages/AuthCallback'));
const ExploreStdn = lazy(() => import('./pages/Student/ExploreStdn'));
const ClubPage = lazy(() => import('./pages/Student/ClubPage'));
const ClubManage = lazy(() => import('./pages/Admin/ClubManage'));
const EventManage = lazy(() => import('./pages/Admin/EventManage'));
const StudentManage = lazy(() => import('./pages/Admin/StudentManage'));
const ProfileStd = lazy(() => import('./pages/Student/ProfileStd'));
const CreateClub = lazy(() => import('./components/Form/CreateClub'));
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
        element: <ExploreStdn />,
      },
      {
        path: '/explore/clbpage', // = "/explore/clbpage" sẽ thay bằng id của trang
        element: <ClubPage />,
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
