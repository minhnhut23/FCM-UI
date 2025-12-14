import { IoStar, IoStarOutline } from 'react-icons/io5';
import { useParams } from 'react-router';
import Collapsible from '../../../../../components/common/Frame/AttachedItem/Collapsible';
import RollbackButton from '../../../../../components/common/Frame/AttachedItem/RollbackButton';

export default function DetailFeedbackManage() {
  const { id } = useParams();
  const student = {
    avatar: 'https://i.pravatar.cc/100?img=5',
    name: 'Tên sinh viên',
    club: 'CLB',
    code: 'CE000000',
    feedback: `Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus.

Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante.

Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc, quis gravida magna mi a libero. Fusce vulputate eleifend sapien. Vestibulum purus quam, scelerisque ut, mollis sed, nonummy id, metus. Nullam accumsan lorem in dui. Cras ultricies mi eu turpis hendrerit fringilla. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; In ac dui quis mi consectetuer lacinia. Nam pretium turpis et arcu.

Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum. Sed aliquam ultrices mauris. Integer ante arcu, accumsan a, consectetuer eget, posuere ut, mauris. Praesent adipiscing. Phasellus ullamcorper ipsum rutrum nunc. Nunc nonummy metus. Vestibulum volutpat pretium libero. Cras id dui. Aenean ut eros et nisl sagittis vestibulum. Nullam nulla eros, ultricies sit amet, nonummy id, imperdiet feugiat, pede. Sed lectus. Donec mollis hendrerit risus. Phasellus nec sem in justo pellentesque facilisis. Etiam imperdiet imperdiet orci. Nunc nec neque.

Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisi. Curabitur ligula sapien, tincidunt non, euismod vitae, posuere imperdiet, leo. Maecenas malesuada. Praesent congue erat at massa. Sed cursus turpis vitae tortor. Donec posuere vulputate arcu. Phasellus accumsan cursus velit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Sed aliquam, nisi quis porttitor congue, elit erat euismod orci, ac placerat dolor lectus quis orci. Phasellus consectetuer vestibulum elit. Aenean tellus metus, bibendum sed, posuere ac, mattis non, nunc. Vestibulum fringilla pede sit amet augue. In turpis. Pellentesque posuere. Praesent turpis. Aenean posuere, tortor sed cursus feugiat, nunc augue blandit nunc, eu sollicitudin urna dolor sagittis lacus. Donec elit libero, sodales nec, volutpat a, suscipit non, turpis. Nullam sagittis. Suspendisse pulvinar, augue ac venenatis condimentum, sem libero volutpat nibh, nec pellentesque velit pede quis nunc. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Fusce id purus. Ut varius tincidunt libero. Phasellus dolor. Maecenas vestibulum mollis`,
  };
  const feedbackRatings = [
    {
      title: 'How satisfied are you with the organization of the event?',
      rating: 4.0,
    },
  ];
  const renderStars = ratingValue => {
    const fullStars = Math.floor(ratingValue);
    const emptyStars = 5 - fullStars;
    return (
      <div className='flex gap-1 text-yellow-400'>
        {[...Array(fullStars)].map((_, i) => (
          <IoStar key={`full-${i}`} />
        ))}
        {[...Array(emptyStars)].map((_, i) => (
          <IoStarOutline key={`empty-${i}`} />
        ))}
      </div>
    );
  };
  return (
    <div className='p-4'>
      <RollbackButton
        onClick={() => (window.location.href = '/management/event/feedback')}
        label='Back to feedback list'
      />
      <h1 className='mb-3 pt-8 text-2xl font-semibold text-gray-800'>
        Feedback Detail Page
      </h1>
      {/* 🎓 Student Info Plate */}
      <div className='my-6'>
        <div className='flex items-center gap-4'>
          <img
            src={student.avatar}
            alt='Avatar'
            className='h-20 w-20 rounded-full border border-gray-300 shadow-sm'
          />
          <div className='flex flex-col'>
            <p className='text-lg font-semibold text-gray-800'>
              {student.name} - {student.club}
            </p>
            <span className='text-sm text-gray-500'>{student.code}</span>
          </div>
        </div>
      </div>
      {/* Feedback Ratings */}
      <div className='space-y-8'>
        {feedbackRatings.map((item, index) => (
          <div key={index}>
            <p className='mb-3 text-lg font-semibold text-gray-800'>
              {item.title}
            </p>
            <div className='flex gap-2 text-3xl'>
              {renderStars(item.rating)}
            </div>
          </div>
        ))}
      </div>
      {/* Student Feedback Text */}
      <div className='mt-8'>
        <p className='mb-3 text-lg font-semibold text-gray-800'>
          Which event would you like to have next?
        </p>
        <Collapsible text={student.feedback} />
      </div>
      <div className='mt-8'>
        <p className='mb-3 text-lg font-semibold text-gray-800'>Others</p>
        <Collapsible text={student.feedback} />
      </div>
    </div>
  );
}
