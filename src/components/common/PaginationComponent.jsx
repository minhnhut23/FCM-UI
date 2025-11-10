import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationComponent({
  page,
  totalPages,
  onPageChange,
}) {
  return (
    <div className='flex justify-center py-6'>
      {' '}
      {/* py-6 adds padding-top and padding-bottom */}
      <Stack spacing={2}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(_, value) => onPageChange(value)}
          showFirstButton
          showLastButton
        />
      </Stack>
    </div>
  );
}
