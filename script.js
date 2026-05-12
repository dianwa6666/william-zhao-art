/* === Painting Data === */
const paintings = [
  {
    id: 0,
    title: '孤独的漫步',
    year: '2024',
    medium: '布面油画',
    size: '60 × 80 cm',
    bg: 'images/abstract1.jpg',
    description: '黄昏时分，一人独行于林间小径。光影在树叶间碎裂，落在肩上像远方的低语。孤独不是寂寞，是与自己对话的奢侈。'
  },
  {
    id: 1,
    title: '雨中的光',
    year: '2024',
    medium: '布面油画',
    size: '50 × 60 cm',
    bg: 'images/abstract2.jpg',
    description: '城市街角的孤独守望。雨水模糊了行人的轮廓，只有路灯在湿漉漉的地面上映出斑驳的光。每一盏灯都是一个未说出口的故事。'
  },
  {
    id: 2,
    title: '黄昏独坐',
    year: '2023',
    medium: '布面油画',
    size: '70 × 90 cm',
    bg: 'images/abstract3.jpg',
    description: '窗边的老人，夕阳将他的影子拉得很长很长。茶杯已凉，他望着远方出神。那一瞬间，整个房间都被寂静填满。'
  },
  {
    id: 3,
    title: '无人之境',
    year: '2023',
    medium: '布面油画',
    size: '80 × 100 cm',
    bg: 'images/abstract4.jpg',
    description: '废弃的站台，铁轨伸向远方。杂草从裂缝中长出，风吹过空荡的长椅。没有了离别和重逢，这里只剩下时间自己的脚步。'
  },
  {
    id: 4,
    title: '夜的独白',
    year: '2023',
    medium: '布面油画',
    size: '60 × 70 cm',
    bg: 'images/abstract5.jpg',
    description: '深夜里一盏孤灯照亮书桌的一角。窗外是沉睡的城市，窗内是清醒的灵魂。夜是孤独者的王国。'
  },
  {
    id: 5,
    title: '秋日的静默',
    year: '2022',
    medium: '布面油画',
    size: '65 × 85 cm',
    bg: 'images/abstract6.jpg',
    description: '满地的落叶，一张空椅，一棵老树。秋天把一切喧嚣都沉淀下来，只剩下金色与寂静。孤独在此刻成为一种温暖的质感。'
  },
  {
    id: 6,
    title: '海边的独石',
    year: '2022',
    medium: '布面油画',
    size: '90 × 70 cm',
    bg: 'images/abstract7.jpg',
    description: '海浪一次次拍打岸边的巨石。它在那里站了千年，见过无数日出日落。孤独不是被遗忘，而是选择了永恒的姿态。'
  },
  {
    id: 7,
    title: '城市孤影',
    year: '2022',
    medium: '布面油画',
    size: '55 × 75 cm',
    bg: 'images/hero-1.jpg',
    description: '地铁车厢里，每个人都沉浸在自己的世界里。玻璃窗上倒映着一张疲惫而平静的脸。在人群中孤独，是最深的孤独。'
  }
];

/* === Hero Background Rotation === */
let heroIndex = 0;
let heroInterval;

function initHero() {
  const slides = document.querySelectorAll('.hero-bg .slide');
  if (slides.length === 0) return;
  slides[0].classList.add('active');
  heroInterval = setInterval(() => {
    slides[heroIndex].classList.remove('active');
    heroIndex = (heroIndex + 1) % slides.length;
    slides[heroIndex].classList.add('active');
    document.querySelectorAll('.hero-indicators .dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === heroIndex);
    });
  }, 5000);
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.hero-bg .slide');
  slides[heroIndex]?.classList.remove('active');
  heroIndex = index;
  slides[heroIndex]?.classList.add('active');
  document.querySelectorAll('.hero-indicators .dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === heroIndex);
  });
  clearInterval(heroInterval);
  heroInterval = setInterval(() => {
    slides[heroIndex].classList.remove('active');
    heroIndex = (heroIndex + 1) % slides.length;
    slides[heroIndex].classList.add('active');
    document.querySelectorAll('.hero-indicators .dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === heroIndex);
    });
  }, 5000);
}

/* === Gallery === */
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  grid.innerHTML = paintings.map(p => `
    <div class="gallery-item" data-id="${p.id}" onclick="openModal(${p.id})">
      <div class="art-bg" style="background-image: url('${p.bg}'); background-size: cover; background-position: center;"></div>
      <div class="overlay">
        <h3>${p.title}</h3>
        <span class="meta">${p.medium} · ${p.size} · ${p.year}</span>
      </div>
    </div>
  `).join('');
}

/* === Modal === */
let modalIndex = 0;

function openModal(id) {
  modalIndex = id;
  const p = paintings[id];
  const modal = document.getElementById('artModal');
  if (!modal) return;
  document.getElementById('modalImage').style.backgroundImage = "url('" + p.bg + "')";
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalMeta').textContent = `${p.medium} · ${p.size} · ${p.year}`;
  document.getElementById('modalDesc').textContent = p.description;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('artModal')?.classList.remove('open');
  document.body.style.overflow = '';
}

function prevArt() {
  const next = (modalIndex - 1 + paintings.length) % paintings.length;
  openModal(next);
}

function nextArt() {
  const next = (modalIndex + 1) % paintings.length;
  openModal(next);
}

/* === Hash Routing === */
const pages = ['home', 'gallery', 'about', 'philosophy', 'contact'];

function navigateTo(hash) {
  const target = hash.replace('#', '') || 'home';
  pages.forEach(p => {
    const el = document.getElementById('page' + p.charAt(0).toUpperCase() + p.slice(1));
    if (el) el.classList.remove('active');
  });
  const targetId = 'page' + target.charAt(0).toUpperCase() + target.slice(1);
  const targetEl = document.getElementById(targetId);
  if (targetEl) targetEl.classList.add('active');

  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + target);
  });

  // Close mobile menu
  document.querySelector('.nav-links')?.classList.remove('open');
  document.querySelector('.hamburger')?.classList.remove('active');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Init gallery if navigating there
  if (target === 'gallery') renderGallery();
}

/* === Contact Form === */
function handleContactSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const orig = btn.textContent;
  btn.textContent = '已发送 ✓';
  btn.style.borderColor = '#4a8';
  btn.style.color = '#4a8';
  e.target.reset();
  setTimeout(() => {
    btn.textContent = orig;
    btn.style.borderColor = '#c9a84c';
    btn.style.color = '#c9a84c';
  }, 3000);
}

/* === Mobile Menu === */
function toggleMenu() {
  document.querySelector('.nav-links')?.classList.toggle('open');
  document.querySelector('.hamburger')?.classList.toggle('active');
}

/* === Init === */
document.addEventListener('DOMContentLoaded', () => {
  initHero();
  renderGallery();

  // Handle hash routing
  window.addEventListener('hashchange', () => navigateTo(location.hash));
  navigateTo(location.hash || '#home');

  // Keyboard shortcuts for modal
  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('artModal');
    if (!modal?.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') prevArt();
    if (e.key === 'ArrowRight') nextArt();
  });

  // Close modal on overlay click
  document.getElementById('artModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
});
