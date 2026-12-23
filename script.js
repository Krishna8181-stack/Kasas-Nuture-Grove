const $ = id => document.getElementById(id);
const menu = $('menu'), nav = $('nav'), form = $('form');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);

document.querySelectorAll('[data-type]').forEach(a => a.onclick = () => form.elements.type.value = a.dataset.type);

// Month is 0-based: 7 = August, 9 = October
const month = new Date().getMonth();
if (month >= 7 && month <= 9) {
  $('season').textContent = 'Harvest is on: orders open now';
} else {
  $('season').textContent = 'Next harvest: August to October';
  $('note').textContent = 'Our apples are harvested from August to October. Send your enquiry now for the next harvest.';
}
$('year').textContent = new Date().getFullYear();

form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const text = `Hello Kasa's Nurture Grove,\n${d.type}\nName: ${d.name}\nPhone: ${d.phone}\nQuantity: ${d.qty} kg\nDelivery to: ${d.city}${d.msg ? '\nMessage: ' + d.msg : ''}`;
  if (e.submitter && e.submitter.value === 'email') {
    location.href = `mailto:kanisheknathta@gmail.com?subject=${encodeURIComponent(d.type + ' - ' + d.qty + ' kg')}&body=${encodeURIComponent(text)}`;
  } else {
    window.open('https://wa.me/916230379220?text=' + encodeURIComponent(text), '_blank');
  }
});
