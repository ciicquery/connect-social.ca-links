// Support direct links to the appointment menu.
const booking = document.getElementById('booking');

function revealBooking() {
  if (location.hash !== '#booking') return;
  booking.open = true;
  booking.scrollIntoView({ block: 'start' });
}

window.addEventListener('hashchange', revealBooking);
revealBooking();

booking.addEventListener('keydown', event => {
  if (event.key === 'Escape' && booking.open) {
    booking.open = false;
    booking.querySelector('summary').focus();
  }
});
