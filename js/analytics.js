(function () {
  if (window.raitbellaAnalyticsBound) return;
  window.raitbellaAnalyticsBound = true;

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href]');
    if (!link || typeof window.gtag !== 'function') return;

    var href = link.getAttribute('href') || '';
    var eventName = '';

    if (/^mailto:/i.test(href)) {
      eventName = 'click_email';
    } else {
      var destination;
      try {
        destination = new URL(href, window.location.href);
      } catch (error) {
        return;
      }

      if (destination.hostname === 'linkedin.com' || destination.hostname.endsWith('.linkedin.com')) {
        eventName = 'click_linkedin';
      } else if (destination.hostname === 'github.com' || destination.hostname.endsWith('.github.com')) {
        eventName = 'click_github';
      }
    }

    if (eventName) {
      window.gtag('event', eventName, {
        link_location: window.location.pathname,
        transport_type: 'beacon'
      });
    }
  });
})();
