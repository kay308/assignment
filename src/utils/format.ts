
export const formatDateTimeForAPI = (date: Date): string => {
  return date.toISOString().slice(0, 19);
};

export const splitDateTime = (date: Date) => {
  const dateStr = date.toISOString().split('T')[0];
  const timeStr = date.toTimeString().split(' ')[0];
  return { date: dateStr, time: timeStr };
};

export const createCallKey = (location: string, date: Date): string => {
  return `${location}-${date.toISOString()}`;
}; 