// src/routes/index.jsx
import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router';
import CommentModal from '../components/post/CommentModal';
import LandingPage from '../layouts/LandingPage';
import CreateEvent from '../pages/Student/Event/CreateEvent';
import Event from '../pages/Student/Event/Event';
import ExploreStd from '../pages/Student/Explore/ExploreListClub';
import Home from '../pages/Student/Home';
import { adminRoutes } from './Admin';
import { studentRoutes } from './Student';

const AuthCallback = lazy(() => import('../pages/AuthCallback'));
const ExploreClb = lazy(() => import('../pages/Student/Explore/ExploreClb'));

const ListParticipants = lazy(
  () => import('../pages/Student/Event/ListParticipants')
);
const EventDetail = lazy(() => import('../pages/Student/Event/EventDetail'));
export const router = createBrowserRouter([
  {
    element: <LandingPage />,
    children: [
      {
        path: '/auth/callback',
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <AuthCallback />
          </Suspense>
        ),
      },
      { index: true, element: <Home /> },
      {
        path: '/post/:postId',
        element: (
          <Suspense fallback={null}>
            <CommentModal />
          </Suspense>
        ),
      },
      { path: 'explore', element: <ExploreStd /> },
      { path: 'event', element: <Event /> },

      { path: 'explore/clbpage/:id', element: <ExploreClb /> },
      { path: 'form/createevt', element: <CreateEvent /> },

      { path: 'event/participants/:id', element: <ListParticipants /> },
      { path: 'event/detail/:id', element: <EventDetail /> },
      studentRoutes,
      adminRoutes,
    ],
  },
]);
