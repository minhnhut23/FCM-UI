import { lazy } from 'react';
import LandingPage from '../layouts/LandingPage';

const Home = lazy(() => import('../pages/Student/Home'));
const PostDetail = lazy(() => import('../pages/Student/Post/PostDetail'));
const ExploreClb = lazy(() => import('../pages/Student/Explore/ExploreClb'));
const ExploreStd = lazy(
  () => import('../pages/Student/Explore/ExploreListClub')
);
const Event = lazy(() => import('../pages/Student/Event/Event'));
const EventDetail = lazy(() => import('../pages/Student/Event/EventDetail'));
const ListStudentJoin = lazy(
  () => import('../pages/Student/Event/ListStudentJoin')
);
const CheckAttend = lazy(() => import('../pages/Student/Event/CheckAttend'));
const CreateEvent = lazy(() => import('../pages/Student/Event/CreateEvent'));
const ClubPage = lazy(() => import('../pages/Student/Club/ClubPage'));
const ClubFeedback = lazy(
  () => import('../pages/Student/Feedback/FeedbackClub/ClubFeedback')
);
const UpdateClub = lazy(() => import('../pages/Student/Club/UpdateClub'));
const StdClubsState = lazy(
  () => import('../pages/Student/Club/MemberClubsState')
);
const FeedbackManage = lazy(
  () => import('../pages/Student/Feedback/FeedbackEvent/FeedbackManage')
);

const MemberRequests = lazy(
  () => import('../pages/Student/Manager/MemberRequests')
);
const CreateClub = lazy(() => import('../pages/Student/Club/CreateClub'));
const PayFundFeeQR = lazy(() => import('../pages/Student/Fund/FundFeeQR'));
const FundBankInfoEdit = lazy(
  () => import('../pages/Student/Fund/FundBankInfoEdit')
);

const ProfileStd = lazy(() => import('../pages/Student/Profile/ProfileStd'));
const EditProfile = lazy(() => import('../pages/Student/Profile/EditProfile'));
const FormFeedback = lazy(
  () => import('../pages/Student/Feedback/FeedbackEvent/FormFeedback')
);
const DetailFeedbackManage = lazy(
  () => import('../pages/Student/Feedback/FeedbackEvent/DetailFeedbackManage')
);

export const studentRoutes = {
  path: '/',
  element: <LandingPage />,
  children: [
    { index: true, element: <Home /> },
    { path: 'post', element: <PostDetail /> },
    { path: 'explore', element: <ExploreStd /> },
    { path: 'explore/clbpage/:id', element: <ExploreClb /> },
    { path: 'event', element: <Event /> },
    { path: 'form/createevt', element: <CreateEvent /> },
    { path: 'event/detail/:id', element: <EventDetail /> },
    { path: 'event/listjoin', element: <ListStudentJoin /> },
    { path: 'event/checkattend', element: <CheckAttend /> },
    { path: 'club/:id', element: <ClubPage /> },
    { path: 'club/update', element: <UpdateClub /> },
    { path: 'club/feedback/:id', element: <ClubFeedback /> },
    { path: 'fund/QR/:clubId', element: <PayFundFeeQR /> },
    { path: 'fund/edit/QR', element: <FundBankInfoEdit /> },
    { path: 'club/:id/member/requests', element: <MemberRequests /> },
    { path: 'profile', element: <ProfileStd /> },
    { path: 'profile/edit', element: <EditProfile /> },
    { path: 'form/createclub', element: <CreateClub /> },
    { path: 'stdclb', element: <StdClubsState /> },
    { path: 'event/feedback', element: <FeedbackManage /> },
    { path: 'event/feedback/:id', element: <DetailFeedbackManage /> },
    { path: 'event/feedback/create', element: <FormFeedback /> },
  ],
};
