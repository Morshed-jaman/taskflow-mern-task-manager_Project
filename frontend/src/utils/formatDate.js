export const formatDate = (date, options = {}) => {
  if (!date) {
    return 'N/A';
  }

  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  });
};

export const formatDateTime = (date) => {
  if (!date) {
    return 'N/A';
  }

  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

export const toInputDateValue = (date) => {
  if (!date) {
    return '';
  }

  return new Date(date).toISOString().split('T')[0];
};
