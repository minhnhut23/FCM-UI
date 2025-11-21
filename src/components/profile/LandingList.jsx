import ListFrame from './ListFrame';

export default function LandingList() {
  return (
    <div className='rounded-lg bg-white shadow-sm'>
      <ListFrame list='Attended List'></ListFrame>
      <ListFrame list='Event List'></ListFrame>
    </div>
  );
}
