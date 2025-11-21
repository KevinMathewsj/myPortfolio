// Dark mode persistence
const darkButtons = document.querySelectorAll('#darkToggle, #darkToggle2');
const body = document.body;
const saved = localStorage.getItem('theme');
if (saved === 'dark') body.classList.add('dark');

darkButtons.forEach(btn => {
  if (!btn) return;
  btn.addEventListener('click', () => {
    body.classList.toggle('dark');
    localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
  });
});

// Mobile nav toggle(s)
document.querySelectorAll('.nav-toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const nav = document.querySelector('.nav-links');
    if (!nav) return;
    nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
  });
});

// Project details modal (simple)
const modal = document.getElementById('projectModal');
const modalInner = document.getElementById('modalInner');

if (modal) {
  document.querySelectorAll('[data-project]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const key = btn.dataset.project;
      let html = '<h2>Project details</h2>';
      if (key === 'trashtron') {
        html += `<h3>TrashTron</h3>
                 <p>IoT-based waste management project. Hardware + microcontroller + cloud dashboard for fill-level alerts.</p>`;
      } else if (key === 'traffic') {
        html += `<h3>Traffic Sign Recognition</h3>
                 <p>CNN model trained on traffic sign images. Preprocessing, augmentation and accuracy tuning included.</p>`;
      } else if (key === 'earthquake') {
        html += `<h3>Earthquake Prediction</h3>
                 <p>CatBoost model trained on seismic datasets with feature engineering and evaluation metrics.</p>`;
      } else {
        html += '<p>More details coming soon.</p>';
      }
      modalInner.innerHTML = html;
      modal.style.display = 'flex';
      modal.setAttribute('aria-hidden','false');
    });
  });

  modal.querySelector('.modal-close').addEventListener('click', () => {
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden','true');
  });

  // click outside to close
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden','true');
    }
  });
}
