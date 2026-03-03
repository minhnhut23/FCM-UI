import { lazy } from 'react';
import { StudentRoutes } from '../components/auth/StudentRoutes';
import RequestMemberUpdate from '../pages/Student/Manager/RequestMemberUpdate';

const PostDetail = lazy(() => import('../pages/Student/Post/PostDetail'));
const ClubPage = lazy(() => import('../pages/Student/Club/ClubPage'));
const ClubFeedback = lazy(
  () => import('../pages/Student/Feedback/FeedbackClub/ListFeedbackClub')
);

import Application from '../pages/Student/Application/Application';

import CreateApplication from '../pages/Student/Application/CreateApplication';
import CreateEvent from '../pages/Student/Event/CreateEvent';
const ListApplication = lazy(
  () => import('../pages/Student/Application/ListApplication')
);

const UpdateClub = lazy(() => import('../pages/Student/Club/UpdateClub'));
const StdClubsState = lazy(
  () => import('../pages/Student/Club/MemberClubsState')
);
const StudentRequestDetail = lazy(
  () => import('../pages/Admin/Management/Club/StudentRequestDetail')
);
const ListFeedbackEvent = lazy(
  () => import('../pages/Student/Feedback/FeedbackEvent/ListFeedbackEvent')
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
const FundManagement = lazy(
  () => import('../components/fund/FundManage/FundManagement')
);
const ContributeManage = lazy(
  () => import('../components/fund/Contribute/ContributeManage')
);
const ApplicationDetail = lazy(
  () => import('../pages/Student/Application/ApplicationDetail')
);

export const studentRoutes = {
  path: '/',
  element: <StudentRoutes />,
  children: [
    { path: 'post', element: <PostDetail /> },
    { path: 'club/:id', element: <ClubPage /> },
    { path: 'club/create/:id', element: <StudentRequestDetail /> },
    { path: 'club/update/:id', element: <UpdateClub /> },
    { path: 'club/feedback/:id', element: <ClubFeedback /> },
    { path: 'club/application/:id', element: <Application /> },
    { path: 'club/fund/QR/:id', element: <PayFundFeeQR /> },
    { path: 'club/fund/QR/edit/:id', element: <FundBankInfoEdit /> },
    { path: 'club/:id/member/requests', element: <MemberRequests /> },
    { path: 'profile', element: <ProfileStd /> }, // Cho chính mình
    { path: 'profile/:id', element: <ProfileStd /> },
    { path: 'profile/edit', element: <EditProfile /> },
    { path: 'form/createclub', element: <CreateClub /> },
    { path: 'stdclb', element: <StdClubsState /> },
    { path: 'form/createevt/:id', element: <CreateEvent /> },
    { path: 'club/list/application/:clubId', element: <ListApplication /> },
    {
      path: 'application/detail/:formId',
      element: <ApplicationDetail />,
    },

    { path: 'event/feedback-list/:id', element: <ListFeedbackEvent /> },
    {
      path: 'club/list/application/create/:id',
      element: <CreateApplication />,
    },
    {
      path: 'event/feedback-detail/:event/:id/:user',
      element: <DetailFeedbackManage />,
    },
    { path: 'event/feedback/create/:id', element: <FormFeedback /> },
    { path: 'event/feedback/edit/:id', element: <FormFeedback /> },
    { path: 'club/fund/:id', element: <FundManagement /> },
    { path: 'club/fund/contribute/:id', element: <ContributeManage /> },
    {
      path: 'club/:id/members/:memberId/request-role-change',
      element: <RequestMemberUpdate />,
    },
  ],
};
