// VOLX — демо-сайт: анимации, меню, форма
(() => {
  document.documentElement.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Светлячки-искры на главном экране
  const hero = document.querySelector('.hero');
  if (hero && !reduceMotion) {
    for (let i = 0; i < 22; i++) {
      const s = document.createElement('span');
      s.className = 'spark';
      const size = 4 + Math.random() * 10;
      s.style.width = s.style.height = size + 'px';
      s.style.left = Math.random() * 100 + '%';
      s.style.top = 55 + Math.random() * 45 + '%';
      s.style.animationDuration = 7 + Math.random() * 9 + 's';
      s.style.animationDelay = -Math.random() * 12 + 's';
      hero.appendChild(s);
    }
  }

  // Появление блоков при скролле
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // Мобильное меню
  const burger = document.getElementById('burger');
  const nav = document.getElementById('mainnav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    });
    nav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      })
    );
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    });
  }

  // Форма: валидация и состояние отправки
  const form = document.getElementById('contact-form');
  if (form) {
    const setErr = (id, msg) => { document.getElementById(id).textContent = msg; };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const contact = form.contact.value.trim();
      const msg = form.message.value.trim();
      let ok = true;
      setErr('err-name', ''); setErr('err-contact', ''); setErr('err-msg', '');
      if (name.length < 2) { setErr('err-name', 'Представьтесь, пожалуйста'); ok = false; }
      const contactOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || /^[+\d][\d\s()\-]{9,}$/.test(contact);
      if (!contactOk) { setErr('err-contact', 'Укажите корректный email или телефон'); ok = false; }
      if (msg.length < 10) { setErr('err-msg', 'Напишите чуть подробнее (от 10 символов)'); ok = false; }
      if (!ok) return;
      form.classList.add('sent');
      form.querySelector('button[type="submit"]').disabled = true;
      form.querySelector('button[type="submit"]').textContent = 'Отправлено ✓';
    });
  }
})();
