const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuToggle.addEventListener('click', () => navMenu.classList.toggle('open'));
navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navMenu.classList.remove('open')));
document.getElementById('yearNow').textContent = new Date().getFullYear();

// If assets/profile.jpg exists, show it and hide the placeholder.
const photo = document.getElementById('profilePhoto');
photo.addEventListener('load', () => {
  photo.style.display = 'block';
  document.getElementById('photoPlaceholder').style.display = 'none';
});
