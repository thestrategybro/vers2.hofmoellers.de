const NAV_ITEMS = [
  { href: 'angebote.html', label: 'Angebote' },
  { href: 'pferde.html', label: 'Tiere & Hof' },
  { href: 'archehof.html', label: 'Arche-Hof' },
  { href: 'seminarraeume.html', label: 'Räume' },
  { href: 'ueber-uns.html', label: 'Über uns' },
  { href: 'kontakt.html', label: 'Kontakt' }
];

function getSavedBookings() {
  try {
    return JSON.parse(localStorage.getItem('hofmoellers_v2_bookings') || '[]');
  } catch (e) {
    return [];
  }
}

function saveBookings(list) {
  localStorage.setItem('hofmoellers_v2_bookings', JSON.stringify(list));
  updateMerklisteBadge();
}

function updateMerklisteBadge() {
  const count = getSavedBookings().length;
  document.querySelectorAll('.js-merkliste-count').forEach(el => {
    el.textContent = count > 0 ? ' (' + count + ')' : '';
  });
}

function initLayout(activePage) {
  const headerEl = document.getElementById('site-header');
  if (headerEl) {
    const linksDesktop = NAV_ITEMS.map(item => {
      const isActive = item.href === activePage;
      const cls = isActive
        ? 'text-[#2C4A34] font-semibold underline underline-offset-8 decoration-2'
        : 'text-[#1E241F]/80 hover:text-[#2C4A34]';
      return '<a href="' + item.href + '" class="' + cls + ' transition">' + item.label + '</a>';
    }).join('');

    const linksMobile = NAV_ITEMS.map(item => {
      const isActive = item.href === activePage;
      const cls = isActive ? 'text-[#2C4A34] font-bold' : 'text-[#1E241F]/85';
      return '<a href="' + item.href + '" class="block py-2 text-sm ' + cls + '">' + item.label + '</a>';
    }).join('');

    headerEl.innerHTML =
      '<header class="sticky top-0 z-40 bg-[#F7F3EC]/95 backdrop-blur border-b border-[#2C4A34]/15">' +
        '<div class="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">' +
          '<a href="index.html" class="flex items-center gap-3">' +
            '<img src="img/logo.png" alt="Begegnungshof Möllers" class="h-10 w-10 rounded-xl object-contain bg-white p-1 border border-[#2C4A34]/15" onerror="this.style.display=\'none\'" />' +
            '<div class="leading-tight">' +
              '<span class="font-display font-bold text-lg text-[#2C4A34] block">Hof Möllers</span>' +
              '<span class="text-[11px] uppercase tracking-widest text-[#1E241F]/60">Coesfeld-Lette</span>' +
            '</div>' +
          '</a>' +
          '<nav aria-label="Hauptnavigation" class="hidden md:flex items-center gap-6 text-sm font-medium">' +
            linksDesktop +
          '</nav>' +
          '<div class="flex items-center gap-2">' +
            '<a href="gutscheine.html" class="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-semibold text-[#2C4A34] bg-[#DCE5DC]/75 hover:bg-[#DCE5DC] transition">Gutscheine</a>' +
            '<a href="termine.html" class="inline-flex items-center px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#7B3426] hover:bg-[#63291E] transition">Termin anfragen<span class="js-merkliste-count"></span></a>' +
            '<button type="button" id="mobileMenuBtn" aria-label="Menü öffnen" class="md:hidden px-3 py-2 rounded-xl border border-[#2C4A34]/20 text-xs font-semibold text-[#2C4A34]">Menü</button>' +
          '</div>' +
        '</div>' +
        '<div id="mobileMenuPanel" class="hidden md:hidden border-t border-[#2C4A34]/10 bg-[#F7F3EC] px-4 py-3 space-y-1">' +
          linksMobile +
          '<a href="gutscheine.html" class="block py-2 text-sm font-semibold text-[#7B3426]">Gutscheine</a>' +
        '</div>' +
      '</header>';

    const btn = document.getElementById('mobileMenuBtn');
    const panel = document.getElementById('mobileMenuPanel');
    if (btn && panel) {
      btn.addEventListener('click', () => panel.classList.toggle('hidden'));
    }
  }

  const footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.innerHTML =
      '<footer class="bg-[#EAE1D3]/75 border-t border-[#2C4A34]/15 py-10 text-sm text-[#1E241F]/80 mt-12">' +
        '<div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">' +
          '<div>' +
            '<p class="font-display font-bold text-base text-[#2C4A34]">Begegnungshof Möllers GbR</p>' +
            '<p class="text-xs text-[#1E241F]/70 mt-0.5">Beikel 6 · 48653 Coesfeld-Lette</p>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-5 text-xs font-medium">' +
            '<a href="angebote.html" class="hover:text-[#2C4A34] transition">Angebote</a>' +
            '<a href="streichelzoo.html" class="hover:text-[#2C4A34] transition">Streichelzoo</a>' +
            '<a href="wanderreitstation.html" class="hover:text-[#2C4A34] transition">Wanderreitstation</a>' +
            '<a href="nachhaltigkeit.html" class="hover:text-[#2C4A34] transition">Nachhaltigkeit</a>' +
            '<a href="gutscheine.html" class="hover:text-[#2C4A34] transition">Gutscheine</a>' +
            '<a href="kontakt.html" class="hover:text-[#2C4A34] transition">Kontakt</a>' +
            '<a href="impressum.html" class="hover:text-[#2C4A34] transition">Impressum</a>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  updateMerklisteBadge();
}
