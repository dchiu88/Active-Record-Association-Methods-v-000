/**
 * Utility functions for date handling
 */

export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getTodayString = (): string => {
  return formatDate(new Date());
};

export const parseDate = (dateString: string): Date => {
  return new Date(dateString);
};

export const getDateDaysAgo = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return formatDate(date);
};

export const getDayName = (dateString: string): string => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const date = parseDate(dateString);
  return days[date.getDay()];
};

export const getDayOfWeek = (dateString: string): number => {
  return parseDate(dateString).getDay();
};

export const isToday = (dateString: string): boolean => {
  return dateString === getTodayString();
};

export const getDaysBetween = (date1: string, date2: string): number => {
  const d1 = parseDate(date1);
  const d2 = parseDate(date2);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const getDateRange = (startDate: string, endDate: string): string[] => {
  const dates: string[] = [];
  let current = parseDate(startDate);
  const end = parseDate(endDate);

  while (current <= end) {
    dates.push(formatDate(current));
    current.setDate(current.getDate() + 1);
  }

  return dates;
};

export const getLast7Days = (): string[] => {
  const dates: string[] = [];
  for (let i = 6; i >= 0; i--) {
    dates.push(getDateDaysAgo(i));
  }
  return dates;
};

export const getLast30Days = (): string[] => {
  const dates: string[] = [];
  for (let i = 29; i >= 0; i--) {
    dates.push(getDateDaysAgo(i));
  }
  return dates;
};
