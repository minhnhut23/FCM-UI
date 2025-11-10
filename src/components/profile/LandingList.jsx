import ListFrame from './ListFrame';

export default function LandingList() {
  return (
    <div className='rounded-lg bg-white p-4 shadow-sm'>
      <ListFrame list='Attended List'></ListFrame>
      <ListFrame list='Event List'></ListFrame>
    </div>
  );
}
