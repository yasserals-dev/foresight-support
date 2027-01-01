// Phone menu, the section links on the Guides page, and the section the language button opens at. No trackers.
(function () {
    var root = document.documentElement;
    function here() { // the section being read
        var on = null;
        document.querySelectorAll('section[data-s]').forEach(function (s) { if (s.getBoundingClientRect().top < 160) on = s.dataset.s; });
        return on;
    }
    function jump(id) { var s = id && document.getElementById(id); if (s) s.scrollIntoView({ behavior: 'instant' }); }
    function mark() {
        var row = document.querySelector('.jump');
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
        if (a.dataset.lang && scrollY > 200 && here()) a.hash = here(); // the other language opens at the same section
    });
    addEventListener('scroll', mark, { passive: true });
    // the browser goes to #section before the fonts arrive, so go there again
    var start = location.hash.slice(1);
    jump(start);
    addEventListener('load', function () { if (start) document.fonts.ready.then(function () { jump(start); }); });
    mark();
})();
