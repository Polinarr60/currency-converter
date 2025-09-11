export const formatDate = (
  date: string | Date,
  locale: string = 'ru-RU'
): string => {
  const convertedDate = new Date(date);

  if (isNaN(convertedDate.getTime())) {
    return typeof date === 'string' ? date : String(date);
  }

  const hasTime =
    typeof date === 'string' &&
    (date.includes('T') || date.includes(' ') || date.includes(':'));

  if (!hasTime) {
    const now = new Date();
    const dateWithCurrentTime = new Date(convertedDate);
    dateWithCurrentTime.setHours(now.getHours());
    dateWithCurrentTime.setMinutes(now.getMinutes());

    return dateWithCurrentTime.toLocaleString(locale, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  }

  return convertedDate.toLocaleString(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};
