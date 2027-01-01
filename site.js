// Language switch, phone menu, and the section links on the Guides page. No trackers.
(function () {
    var root = document.documentElement;
    function shown() { return document.querySelector('.site[lang="' + root.lang + '"]'); }
    function here() { // the section being read
        var on = null;
        shown().querySelectorAll('section[data-s]').forEach(function (s) { if (s.getBoundingClientRect().top < 160) on = s.dataset.s; });
        return on;
    }
    function apply(lang) {
        root.lang = lang;
        root.dir = lang === 'ar' ? 'rtl' : 'ltr';
        try { localStorage.setItem('foresight_lang', lang); } catch (e) {}
        document.title = document.body.getAttribute('data-title-' + lang);
        // a section's address (#support) points at the language that shows
        document.querySelectorAll('.site [data-s]').forEach(function (s) { s.removeAttribute('id'); });
        shown().querySelectorAll('[data-s]').forEach(function (s) { if (s.dataset.s !== 'top') s.id = s.dataset.s; });
    }
    function jump(id) { var s = id && document.getElementById(id); if (s) s.scrollIntoView({ behavior: 'instant' }); }
    function mark() {
        var row = shown().querySelector('.jump');
        if (!row) return;
        var on = here(), links = row.querySelectorAll('a');
        if (scrollY > 0 && scrollY + innerHeight > root.scrollHeight - 40) on = links[links.length - 1].hash.slice(1);
        links.forEach(function (a) {
            var now = a.hash.slice(1) === on;
            if (now && !a.classList.contains('on')) row.firstElementChild.scrollBy({ left: a.getBoundingClientRect().left + a.offsetWidth / 2 - innerWidth / 2 });
            a.classList.toggle('on', now);
        });
    }
    document.addEventListener('click', function (e) {
        var burger = e.target.closest('.burger'), a = e.target.closest('a');
        if (burger) { var open = burger.closest('.top').classList.toggle('open'); burger.setAttribute('aria-expanded', open); return; }
        if (!a) return;
        document.querySelectorAll('.top.open').forEach(function (t) { t.classList.remove('open'); });
        if (a.dataset.lang) {
            e.preventDefault();
            var at = scrollY > 200 ? here() : null;
            apply(a.dataset.lang);
            history.replaceState(null, '', location.pathname + location.hash); // drop ?lang= so a reload keeps the new choice
            if (at) jump(at); else scrollTo({ top: 0, behavior: 'instant' });
            mark();
        }
    });
    addEventListener('scroll', mark, { passive: true });
    apply(root.lang);
    // the browser looks for #section in the English copy, and before the fonts arrive, so go there again
    var start = location.hash.slice(1);
    jump(start);
    addEventListener('load', function () { if (start) document.fonts.ready.then(function () { jump(start); }); });
    mark();
})();
