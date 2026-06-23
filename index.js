// Calculate and update job durations for current positions
function calculateDuration(startDate) {
  const start = new Date(startDate);
  const end = new Date();

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();

  if (months < 0) {
    years--;
    months += 12;
  }

  if (end.getDate() < start.getDate()) {
    months--;
    if (months < 0) {
      years--;
      months += 12;
    }
  }

  const parts = [];
  if (years > 0) parts.push(`${years}yr`);
  if (months > 0) parts.push(`${months} mos`);

  return parts.length > 0 ? parts.join(', ') : '0 mos';
}

// Update all current job durations
function updateJobDurations() {
  const currentJobs = document.querySelectorAll('p[data-is-current="true"]');

  currentJobs.forEach(job => {
    const startDate = job.getAttribute('data-start-date');
    const durationSpan = job.querySelector('.duration');

    if (startDate && durationSpan) {
      const newDuration = calculateDuration(startDate);
      durationSpan.textContent = newDuration;
    }
  });
}

// Run on page load
document.addEventListener('DOMContentLoaded', () => {
  updateJobDurations();
});
