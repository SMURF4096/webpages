/* SS Integration — vanilla JS, no jQuery or legacy libraries. */
(function () {
    "use strict";

    /* Loading spinner fail-safe */
    function releaseSpinner() {
        var spinner = document.getElementById('spinner');
        if (spinner) spinner.classList.remove('show');
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', releaseSpinner, { once: true });
    } else {
        releaseSpinner();
    }
    window.addEventListener('load', releaseSpinner, { once: true });

    /* Sticky navbar elevation + back-to-top + scroll progress */
    var nav = document.querySelector('.sticky-top');
    var backToTop = document.querySelector('.back-to-top');
    var progressBar = document.querySelector('.scroll-progress');

    function onScroll() {
        var y = window.scrollY || window.pageYOffset;
        if (nav) nav.classList.toggle('shadow-sm', y > 24);
        if (backToTop) backToTop.classList.toggle('show', y > 300);
        if (progressBar) {
            var max = document.documentElement.scrollHeight - window.innerHeight;
            progressBar.style.width = (max > 0 ? Math.round((y / max) * 100) : 0) + '%';
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
        backToTop.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* Reveal on scroll (replaces WOW.js .wow classes) */
    var revealEls = document.querySelectorAll('.wow');
    if ('IntersectionObserver' in window && revealEls.length) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealEls.forEach(function (el) { revealObserver.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('animated'); });
    }

    /* Animated counters (replaces counterup.js) */
    function animateCounter(el) {
        var target = parseInt(el.textContent.replace(/[^0-9]/g, ''), 10);
        if (isNaN(target)) return;
        var duration = 2000, start = null;
        function step(ts) {
            if (!start) start = ts;
            var progress = Math.min((ts - start) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased);
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }
    var counters = document.querySelectorAll('[data-toggle="counter-up"]');
    if ('IntersectionObserver' in window && counters.length) {
        var counterObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(function (el) { counterObserver.observe(el); });
    }

    /* Portfolio filter (replaces Isotope): show/hide with a CSS class */
    var filterItems = document.querySelectorAll('#portfolio-flters li');
    var portfolioItems = document.querySelectorAll('.portfolio-container .portfolio-item');
    filterItems.forEach(function (btn) {
        btn.addEventListener('click', function () {
            filterItems.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            var filter = btn.getAttribute('data-filter');
            portfolioItems.forEach(function (item) {
                var match = filter === '*' || item.matches(filter);
                item.classList.toggle('d-none', !match);
            });
        });
    });

    /* Client logo staggered fade-in */
    var logos = document.querySelectorAll('.client-logo');
    if (logos.length) {
        if ('IntersectionObserver' in window) {
            var logoObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        Array.prototype.forEach.call(logos, function (logo, i) {
                            setTimeout(function () { logo.classList.add('fade-in'); }, i * 50);
                        });
                        logoObserver.disconnect();
                    }
                });
            }, { threshold: 0.2 });
            logoObserver.observe(logos[0]);
        } else {
            logos.forEach(function (l) { l.classList.add('fade-in'); });
        }
    }

    /* Timeline line-fill animation */
    var timeline = document.querySelector('.journey-timeline');
    var lineFill = document.querySelector('.timeline-line-fill');
    var timelineItems = document.querySelectorAll('.timeline-item');

    function updateTimeline() {
        if (!timeline || !lineFill) return;
        var rect = timeline.getBoundingClientRect();
        var windowHeight = window.innerHeight;
        var startOffset = windowHeight * 0.8;
        var totalHeight = timeline.offsetHeight;
        var scrolledPast = startOffset - rect.top;
        var percentage = Math.max(0, Math.min(100, (scrolledPast / totalHeight) * 100));
        lineFill.style.height = percentage + '%';
        var lineHeadY = rect.top + totalHeight * (percentage / 100);
        timelineItems.forEach(function (item) {
            var itemRect = item.getBoundingClientRect();
            if (lineHeadY >= itemRect.top + 25) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
    window.addEventListener('scroll', updateTimeline, { passive: true });
    updateTimeline();
}());

/* Service tabs (homepage) */
(function () {
    "use strict";
    var tabs = document.querySelectorAll('.svc-tab');
    if (!tabs.length) return;
    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            document.querySelectorAll('.svc-tab').forEach(function (t) {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            document.querySelectorAll('.svc-panel').forEach(function (p) {
                p.classList.remove('active');
                p.hidden = true;
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            var panel = document.getElementById(tab.getAttribute('data-tab'));
            if (panel) {
                panel.hidden = false;
                panel.classList.add('active');
            }
        });

        tab.addEventListener('keydown', function (event) {
            if (event.key !== 'ArrowDown' && event.key !== 'ArrowRight' && event.key !== 'ArrowUp' && event.key !== 'ArrowLeft') return;
            event.preventDefault();
            var list = Array.prototype.slice.call(tabs);
            var direction = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
            var next = list[(list.indexOf(tab) + direction + list.length) % list.length];
            next.focus();
            next.click();
        });
    });
}());

/* Online company profile chapter navigation */
(function () {
    "use strict";
    var chapters = document.querySelectorAll('.profile-chapter[id]');
    var links = document.querySelectorAll('.profile-toc a[href^="#"]');
    if (!chapters.length || !links.length || !('IntersectionObserver' in window)) return;

    var chapterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            links.forEach(function (link) {
                if (link.getAttribute('href') === '#' + entry.target.id) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        });
    }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });

    chapters.forEach(function (chapter) { chapterObserver.observe(chapter); });
}());
