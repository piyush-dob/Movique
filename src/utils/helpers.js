/**
 * Formats a rating value to one decimal place (e.g., 4.567 -> 4.6)
 */
export const formatRating = (rating) => {
  if (!rating && rating !== 0) return '0.0';
  return Number(rating).toFixed(1);
};

/**
 * Formats video duration from minutes to standard string (e.g., 125 -> "2h 5m")
 */
export const formatDuration = (minutes) => {
  if (!minutes) return '0m';
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hrs > 0) {
    return `${hrs}h ${mins > 0 ? `${mins}m` : ''}`;
  }
  return `${mins}m`;
};

/**
 * Capitalizes the first letter of each word in a string
 */
export const capitalizeWords = (str) => {
  if (!str) return '';
  return str
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Simulates a delay for async tasks (useful for mocking service calls)
 */
export const delay = (ms = 800) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Formats a byte size into readable string (e.g., 1500000000 -> "1.4 GB")
 */
export const formatSize = (bytes) => {
  if (!bytes) return '0 MB';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1024) {
    return `${(mb / 1024).toFixed(1)} GB`;
  }
  return `${Math.round(mb)} MB`;
};

/**
 * Generates continue watching random progress (for dummy continue watching card initialize)
 */
export const getRandomProgress = () => {
  return Math.floor(Math.random() * 60) + 15; // 15% to 75%
};
