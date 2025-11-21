// src/routes/studentRoutes.jsx
import { lazy } from 'react';
import LandingPage from '../layouts/LandingPage';

const Home = lazy(() => import('../pages/Student/Home'));
const ExploreClb = lazy(() => import('../pages/Student/Explore/ExploreClb'));
const ExploreStd = lazy(
  () => import('../pages/Student/Explore/ExploreListClub')
);
const Event = lazy(() => import('../pages/Student/Event/Event'));
const EventDetail = lazy(
  () => import('../pages/Student/Explore/ExploreListClub')
);
const ClubPage = lazy(() => import('../pages/Student/Club/ClubPage'));
const MemberRequests = lazy(
  () => import('../pages/Student/Manager/MemberRequests')
);
const CreateClub = lazy(() => import('../pages/Student/CreateClub'));
const ProfileStd = lazy(() => import('../pages/Student/Profile/ProfileStd'));
const EditProfile = lazy(() => import('../pages/Student/Profile/EditProfile'));
const StdClubsState = lazy(
  () => import('../pages/Student/Club/MemberClubsState')
);

export const studentRoutes = {
  path: '/',
  element: <LandingPage />,
  children: [
    { index: true, element: <Home /> },
    { path: 'explore', element: <ExploreStd /> },
    { path: 'explore/clbpage/:id', element: <ExploreClb /> },
    { path: 'event', element: <Event /> },
    { path: 'event/evtdetail', element: <EventDetail /> },
    { path: 'club/:id', element: <ClubPage /> },
    { path: 'club/:id/member/requests', element: <MemberRequests /> },
    { path: 'profile', element: <ProfileStd /> },
    { path: 'profile/edit', element: <EditProfile /> },
    { path: 'form/createclub', element: <CreateClub /> },
    { path: 'stdclb', element: <StdClubsState /> },
  ],
};
