// +: 목록 판, i: 설명 판(왼쪽 절반). Esc로 닫는다
(() => {
  const root = document.documentElement, plus = document.querySelector('.plus'), info = document.querySelector('.info');
  let from = null; // 설명을 연 i 버튼
  const menu = (on) => { root.classList.toggle('menu-on', on); plus.setAttribute('aria-expanded', on); plus.setAttribute('aria-label', on ? '목록 닫기' : '목록'); if (on) shut(); };
  const shut = () => { if (info.hidden) return; info.hidden = true; info.replaceChildren(); from?.setAttribute('aria-expanded', 'false'); from?.focus({ preventScroll: true }); from = null; };
  const open = (b) => {
    if (from === b) return shut();
    shut(); menu(false); from = b; b.setAttribute('aria-expanded', 'true');
    info.append(b.closest('.pj').querySelector('template.it').content.cloneNode(true)); info.hidden = false; info.scrollTop = 0;
    info.querySelector('.x').onclick = shut;
  };
  plus.onclick = () => menu(!root.classList.contains('menu-on'));
  document.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', () => menu(false)));
  document.querySelectorAll('.ib').forEach((b) => { b.setAttribute('aria-expanded', 'false'); b.onclick = () => open(b); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!info.hidden) shut(); else menu(false); } });
  // 다른 작업으로 내려가면 설명은 닫는다
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting && from && e.target.contains(from)) shut(); }), { threshold: 0 });
  document.querySelectorAll('.pj').forEach((s) => seen.observe(s));
  addEventListener('pageshow', () => menu(false));
})();
