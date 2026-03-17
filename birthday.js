// If using window.showNotification from app.js:
const birthdayInput = document.getElementById('birthdayInput');
const saveBirthdayBtn = document.getElementById('saveBirthday');
const birthdayStatus = document.getElementById('birthdayStatus');

const BIRTHDAY_KEY = 'userBirthday'; // stored as "YYYY-MM-DD"

function loadBirthday() {
  const stored = localStorage.getItem(BIRTHDAY_KEY);
  if (stored) {
    birthdayInput.value = stored;
    updateBirthdayStatus(stored);
    checkTodayBirthday(stored);
  } else {
    birthdayStatus.textContent = 'No birthday set yet.';
  }
}

function updateBirthdayStatus(dateStr) {
  const date = new Date(dateStr);
  if (isNaN(date)) {
    birthdayStatus.textContent = 'Invalid date.';
    return;
  }
  const options = { month: 'long', day: 'numeric' };
  birthdayStatus.textContent = `Your birthday is set to ${date.toLocaleDateString([], options)}.`;
}

function checkTodayBirthday(dateStr) {
  const today = new Date();
  const birthday = new Date(dateStr);
  if (
    today.getMonth() === birthday.getMonth() &&
    today.getDate() === birthday.getDate()
  ) {
    if (!localStorage.getItem('birthdayNotifiedToday')) {
      window.showNotification('🎉 Happy Birthday!');
      localStorage.setItem('birthdayNotifiedToday', new Date().toDateString());
    }
  } else {
    // reset flag when it’s not birthday
    localStorage.removeItem('birthdayNotifiedToday');
  }
}

saveBirthdayBtn.addEventListener('click', () => {
  const value = birthdayInput.value;
  if (!value) {
    birthdayStatus.textContent = 'Please select a date.';
    return;
  }
  localStorage.setItem(BIRTHDAY_KEY, value);
  updateBirthdayStatus(value);
  checkTodayBirthday(value);
});

loadBirthday();
