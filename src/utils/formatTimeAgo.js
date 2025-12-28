export const formatTimeAgo = dateString => {
  if (!dateString) return 'Just now';

  const now = new Date();
  const past = new Date(
    dateString.endsWith('Z') ? dateString : `${dateString}Z`
  );

  // Fix Arithmetic error by using .getTime()
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (diffInSeconds < 60) return 'Just now';

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m`;

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h`;

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays}d`;

  return past.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};
