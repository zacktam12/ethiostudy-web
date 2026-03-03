import { AnalyticsTimeRange } from '@/features/teacher/types';

export const formatRelativeTime = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
};

export const getTimeRangeDates = (range: AnalyticsTimeRange): { startDate: string; endDate: string } => {
  const end = new Date();
  const start = new Date();

  switch (range) {
    case '7days':
      start.setDate(end.getDate() - 7);
      break;
    case '30days':
      start.setDate(end.getDate() - 30);
      break;
    case '90days':
      start.setDate(end.getDate() - 90);
      break;
    case 'year':
      start.setMonth(0, 1);
      break;
    case 'all':
      start.setFullYear(2020, 0, 1);
      break;
    default:
      start.setDate(end.getDate() - 30);
  }

  const formatDate = (date: Date) => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  return {
    startDate: formatDate(start),
    endDate: formatDate(end)
  };
};
