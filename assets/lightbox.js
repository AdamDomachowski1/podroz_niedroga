// Powiększanie zdjęć: klik w miniaturę otwiera dużą wersję.
// Strzałki: poprzednie/następne zdjęcie z tej samej grupy (.photos). Esc lub klik w tło zamyka.
(function () {
  var links = [], idx = 0, box, img, cap, prev, next;

  function build() {
    box = document.createElement('div');
    box.className = 'lb';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Powiększone zdjęcie');
    box.innerHTML =
      '<button type="button" class="lb-x" aria-label="Zamknij">×</button>' +
      '<button type="button" class="lb-p" aria-label="Poprzednie zdjęcie">‹</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="lb-n" aria-label="Następne zdjęcie">›</button>';
    document.body.appendChild(box);
    img = box.querySelector('img');
    cap = box.querySelector('figcaption');
    prev = box.querySelector('.lb-p');
    next = box.querySelector('.lb-n');
    box.querySelector('.lb-x').onclick = close;
    prev.onclick = function (e) { e.stopPropagation(); show(idx - 1); };
    next.onclick = function (e) { e.stopPropagation(); show(idx + 1); };
    box.onclick = function (e) { if (e.target === box || e.target.tagName === 'FIGURE') close(); };
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  function show(i) {
    if (i < 0 || i >= links.length) return;
    idx = i;
    var a = links[i], t = a.querySelector('img');
    img.src = a.href;
    img.alt = t ? t.alt : '';
    var fc = a.parentNode.querySelector('figcaption');
    cap.textContent = fc ? fc.textContent : '';
    prev.hidden = i === 0;
    next.hidden = i === links.length - 1;
  }

  function close() {
    box.hidden = true;
    img.removeAttribute('src');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.photos a');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (!box) build();
    links = Array.prototype.slice.call(a.closest('.photos').querySelectorAll('a'));
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    show(links.indexOf(a));
  });
})();
