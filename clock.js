const clockTime = document.getElementById('clockTime');
const clockDate = document.getElementById('clockDate');

function updateClock() {
  const now = new Date();
  clockTime.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  clockDate.textContent = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
}

updateClock();
setInterval(updateClock, 1000);
