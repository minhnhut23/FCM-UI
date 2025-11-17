import LandingList from '../../components/profile/LandingList';
import ProfileFrame from '../../components/profile/ProfileDetailFrame';

export default function ProfileStd() {
  return (
    <div>
      <ProfileFrame
        avatar=''
        name='Hong có nhớ'
        nickname='aibic'
        studentId='CE1244XXX'
        email='example@gmail.com'
        bio='Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ công an, tôi khẳng định mình không liên quan tới nhóm này....Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ công an, tôi khẳng định mình không liên quan tới nhóm này....Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ công an, tôi khẳng định mình không liên quan tới nhóm này....'
      ></ProfileFrame>
      <LandingList />
    </div>
  );
}
