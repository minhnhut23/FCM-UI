import { lazy } from 'react';
import LandingPage from '../layouts/LandingPage';

const Home = lazy(() => import('../pages/Student/Home'));
const ExploreClb = lazy(() => import('../pages/Student/Explore/ExploreClb'));
const ExploreStd = lazy(
  () => import('../pages/Student/Explore/ExploreListClub')
);
const Event = lazy(() => import('../pages/Student/Event/Event'));
const EventDetail = lazy(() => import('../pages/Student/Event/EventDetail'));
const CreateEvent = lazy(() => import('../pages/Student/Event/CreateEvent'));
const ClubPage = lazy(() => import('../pages/Student/Club/ClubPage'));
const StdClubsState = lazy(
  () => import('../pages/Student/Club/MemberClubsState')
);
const ClubMember = lazy(() => import('../pages/Student/Club/ClubMember'));
const FeedbackManage = lazy(
  () => import('../pages/Student/Feedback/FeedbackEvent/FeedbackManage')
);
const DetailFeedbackManage = lazy(
  () => import('../pages/Student/Feedback/FeedbackEvent/DetailFeedbackManage')
);

const MemberRequests = lazy(
  () => import('../pages/Student/Manager/MemberRequests')
);
const CreateClub = lazy(() => import('../pages/Student/CreateClub'));
const PayFundFeeQR = lazy(() => import('../pages/Student/Fund/FundFeeQR'));
const FundBankInfoEdit = lazy(
  () => import('../pages/Student/Fund/FundBankInfoEdit')
);

const ProfileStd = lazy(() => import('../pages/Student/Profile/ProfileStd'));
const EditProfile = lazy(() => import('../pages/Student/Profile/EditProfile'));

export const studentRoutes = {
  path: '/',
  element: <LandingPage />,
  children: [
    { index: true, element: <Home /> },
    { path: 'explore', element: <ExploreStd /> },
    { path: 'explore/clbpage/:id', element: <ExploreClb /> },
    { path: 'event', element: <Event /> },
    { path: 'form/createevt', element: <CreateEvent /> },
    { path: 'event/evtdetail', element: <EventDetail /> },
    { path: 'club/:id', element: <ClubPage /> },
    { path: 'fund/QR/:clubId', element: <PayFundFeeQR /> },
    { path: 'fund/edit/QR', element: <FundBankInfoEdit /> },
    { path: 'club/:id/member/requests', element: <MemberRequests /> },
    { path: 'profile', element: <ProfileStd /> },
    { path: 'profile/edit', element: <EditProfile /> },
    { path: 'form/createclub', element: <CreateClub /> },
    { path: 'stdclb', element: <StdClubsState /> },
    { path: 'event/feedback', element: <FeedbackManage /> },
    { path: 'event/feedback/detail/:id', element: <DetailFeedbackManage /> },
    { path: 'club/member', element: <ClubMember /> },
  ],
};
