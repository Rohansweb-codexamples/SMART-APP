const calendarContainer = document.getElementById('calendarContainer');

function renderCalendar() {
  const now = new Date();
  const monthName = now.toLocaleString([], { month: 'long' });
  const year = now.getFullYear();

  const title = document.createElement('div');
  title.textContent = `${monthName} ${year}`;
  title.style.fontWeight = '600';
  title.style.marginBottom = '8px';

  const info = document.createElement('div');
  info.textContent = 'Upcoming events feature coming soon.';
  info.style.color = '#6b7280';
  info.style.fontSize = '0.9rem';

  calendarContainer.innerHTML = '';
  calendarContainer.appendChild(title);
  calendarContainer.appendChild(info);
}

renderCalendar();
