/* The Bake Basket: small progressive enhancements. No third-party code, no innerHTML from user data. */
(function () {
  'use strict';

  // Close the mobile menu after a link is chosen.
  var mnav = document.querySelector('.mnav');
  if (mnav) {
    mnav.addEventListener('click', function (e) {
      if (e.target.closest('a')) mnav.removeAttribute('open');
    });
  }

  // Send a GTM event for every WhatsApp, call and email click.
  window.dataLayer = window.dataLayer || [];
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href');
    var ev = h.indexOf('wa.me') > -1 ? 'whatsapp_click' : h.indexOf('tel:') === 0 ? 'call_click' : h.indexOf('mailto:') === 0 ? 'email_click' : null;
    if (ev) window.dataLayer.push({ event: ev, link_location: a.getAttribute('data-loc') || 'page', page_path: location.pathname });
  });
})();
