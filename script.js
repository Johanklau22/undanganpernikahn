const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.16 }
);

reveals.forEach(item => observer.observe(item));

const weddingDate = new Date("2026-07-07T18:00:00+08:00").getTime();
const day = 1000 * 60 * 60 * 24;
const hour = 1000 * 60 * 60;
const minute = 1000 * 60;

const countdownNodes = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};

function pad(value) {
  return String(Math.max(0, value)).padStart(2, "0");
}

function updateCountdown() {
  const distance = Math.max(0, weddingDate - Date.now());

  countdownNodes.days.textContent = pad(Math.floor(distance / day));
  countdownNodes.hours.textContent = pad(Math.floor((distance % day) / hour));
  countdownNodes.minutes.textContent = pad(Math.floor((distance % hour) / minute));
  countdownNodes.seconds.textContent = pad(Math.floor((distance % minute) / 1000));
}

updateCountdown();
setInterval(updateCountdown, 1000);
