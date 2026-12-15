// ============ 主题切换 ============
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

// 读取本地存储或系统偏好
const savedTheme = localStorage.getItem('theme');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
if (savedTheme === 'dark' || (!savedTheme && systemDark)) {
  root.setAttribute('data-theme', 'dark');
}

themeToggle.addEventListener('click', () => {
  const isDark = root.getAttribute('data-theme') === 'dark';
  root.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

// ============ 移动端菜单 ============
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});

nav.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// ============ 滚动效果 ============
const header = document.getElementById('siteHeader');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function onScroll() {
  // 导航栏背景
  header.classList.toggle('scrolled', window.scrollY > 30);

  // 当前导航高亮
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ============ 进入视口动画 ============
const revealElements = document.querySelectorAll('.section-heading, .about-text, .skills-card, .work-card, .post-item, .contact-card');
revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), index * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => observer.observe(el));

// ============ 年份 ============
document.getElementById('year').textContent = new Date().getFullYear();

// ============ 邮箱点击复制 ============
const emailBox = document.getElementById('emailBox');
if (emailBox) {
  const copyEmail = () => {
    const email = emailBox.querySelector('.email-value').textContent.trim();
    const done = () => {
      const hint = emailBox.querySelector('.email-copy');
      hint.textContent = '已复制 ✓';
      emailBox.classList.add('copied');
      setTimeout(() => {
        hint.textContent = '点击复制';
        emailBox.classList.remove('copied');
      }, 2000);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(done).catch(() => fallbackCopy(email, done));
    } else {
      fallbackCopy(email, done);
    }
  };
  const fallbackCopy = (text, cb) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); cb(); } catch (e) {}
    document.body.removeChild(ta);
  };
  emailBox.addEventListener('click', copyEmail);
  emailBox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); copyEmail(); }
  });
}
