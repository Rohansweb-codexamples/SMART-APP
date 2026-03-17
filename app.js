// Theme toggle
const body = document.body;
const themeToggle = document.getElementById('themeToggle');

if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
});

// Notification bar
const notificationBar = document.getElementById('notificationBar');
const notificationText = document.getElementById('notificationText');

export function showNotification(message) {
  notificationText.textContent = message;
  notificationBar.classList.remove('hidden');
  setTimeout(() => {
    notificationBar.classList.add('hidden');
  }, 4000);
}
