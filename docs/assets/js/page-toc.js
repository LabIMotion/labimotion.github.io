// "On this page" outline for long pages (posts, guides).
//
// Collects the H2/H3 headings of the page body (kramdown gives them ids) and
// renders them twice: a sticky right-hand column for wide screens and a
// collapsible <details> above the first section for narrow screens. CSS in
// _sass/custom/custom.scss decides which one shows. Headings with the
// .no_toc class are skipped; a page with fewer than two headings gets none.
(function () {
  var MIN_HEADINGS = 2;
  var SPY_OFFSET = 96; // px below the viewport top that counts as "reading"

  function headingText(h) {
    var clone = h.cloneNode(true);
    clone.querySelectorAll('.anchor-heading').forEach(function (a) { a.remove(); });
    // Leading emoji (🔗, 🚀 …) stay in the heading but are noise in the outline
    return clone.textContent.trim().replace(/^[\p{Extended_Pictographic}\u{FE0F}\u{200D}\s]+/u, '');
  }

  function buildList(headings) {
    var ul = document.createElement('ul');
    ul.className = 'page-toc-list';
    headings.forEach(function (h) {
      var li = document.createElement('li');
      li.className = 'page-toc-' + h.tagName.toLowerCase();
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = headingText(h);
      li.appendChild(a);
      ul.appendChild(li);
    });
    return ul;
  }

  function init() {
    var root = document.documentElement;
    var content = document.querySelector('.main-content');
    var main = content && content.querySelector('main');
    if (!main) return;

    var headings = Array.prototype.filter.call(
      main.querySelectorAll('h2[id], h3[id]'),
      function (h) {
        return !h.classList.contains('no_toc') &&
          !h.closest('.post-preview, .apple-hero-light, .subscribe-card, .apple-card');
      }
    );

    if (headings.length < MIN_HEADINGS) {
      root.classList.remove('has-page-toc');
      return;
    }
    root.classList.add('has-page-toc');

    // Wide screens: sticky column
    var aside = document.createElement('nav');
    aside.className = 'page-toc';
    aside.setAttribute('aria-label', 'On this page');
    var title = document.createElement('p');
    title.className = 'page-toc-title';
    title.textContent = 'On this page';
    aside.appendChild(title);
    aside.appendChild(buildList(headings));
    var top = document.createElement('a');
    top.className = 'page-toc-top';
    top.href = '#top';
    top.textContent = 'Back to top';
    aside.appendChild(top);
    content.appendChild(aside);

    // Narrow screens: collapsible block before the first section
    var details = document.createElement('details');
    details.className = 'page-toc-mobile';
    var summary = document.createElement('summary');
    summary.textContent = 'On this page';
    details.appendChild(summary);
    details.appendChild(buildList(headings));
    headings[0].parentNode.insertBefore(details, headings[0]);
    details.addEventListener('click', function (e) {
      if (e.target.closest('a')) details.open = false;
    });

    // Scroll-spy: highlight the last heading that has scrolled past the top
    var links = aside.querySelectorAll('.page-toc-list a');
    function update() {
      var active = -1;
      for (var i = 0; i < headings.length; i++) {
        if (headings[i].getBoundingClientRect().top - SPY_OFFSET <= 0) active = i;
        else break;
      }
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) active = headings.length - 1;
      links.forEach(function (a, i) { a.classList.toggle('is-active', i === active); });
    }
    var queued = false;
    window.addEventListener('scroll', function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; update(); });
    }, { passive: true });
    update();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
