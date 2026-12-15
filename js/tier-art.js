/* CareerCompass landing page: animated artwork on the pricing cards.
   Fills every <div class="tier-art" data-art="silver|gold|platinum"> with an SVG:
   a silver bar, a gold bar, or a platinum ore nugget. Each one floats gently and
   has a light sweep across it (CSS in styles.css; turned off for reduced motion). */
(function () {
  'use strict';

  var n = 0;

  // Bar (ingot) faces, seen from the front and slightly above.
  var BAR = {
    top: '32,16 88,16 90,30 30,30',
    front: '30,30 90,30 108,60 12,60',
    left: '32,16 30,30 12,60 14,46',
    right: '88,16 90,30 108,60 106,46',
    outline: '32,16 88,16 106,46 108,60 12,60 14,46',
  };

  var BAR_COLORS = {
    silver: {
      top: ['#FAFAFA', '#C0C0C0'], front: ['#C0C0C0', '#8C8C8C'],
      left: '#A9A9A9', right: '#7A7A7A', edge: '#6E6E6E', stamp: '#7F7F7F', label: 'Ag 999',
    },
    gold: {
      top: ['#FFF3A8', '#FFD700'], front: ['#FFD700', '#C9A200'],
      left: '#E6BE00', right: '#A88600', edge: '#8F7200', stamp: '#9C7A00', label: 'Au 999.9',
    },
  };

  function bar(kind) {
    var c = BAR_COLORS[kind];
    var id = 'ta' + (++n);
    return '<svg viewBox="0 0 120 80" role="img" aria-label="' + (kind === 'gold' ? 'Gold' : 'Silver') + ' bar">' +
      '<defs>' +
        '<linearGradient id="' + id + 't" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.top[0] + '"/><stop offset="1" stop-color="' + c.top[1] + '"/></linearGradient>' +
        '<linearGradient id="' + id + 'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.front[0] + '"/><stop offset="1" stop-color="' + c.front[1] + '"/></linearGradient>' +
        '<linearGradient id="' + id + 's" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
        '<clipPath id="' + id + 'c"><polygon points="' + BAR.outline + '"/></clipPath>' +
      '</defs>' +
      '<ellipse class="ta-shadow" cx="60" cy="71" rx="46" ry="4.5" fill="#3C4044" opacity=".18"/>' +
      '<g class="ta-body">' +
        '<polygon points="' + BAR.left + '" fill="' + c.left + '"/>' +
        '<polygon points="' + BAR.right + '" fill="' + c.right + '"/>' +
        '<polygon points="' + BAR.front + '" fill="url(#' + id + 'f)"/>' +
        '<polygon points="' + BAR.top + '" fill="url(#' + id + 't)"/>' +
        '<rect x="40" y="19.5" width="40" height="7" rx="1.5" fill="none" stroke="' + c.stamp + '" stroke-opacity=".55" stroke-width=".8"/>' +
        '<text x="60" y="50" text-anchor="middle" font-size="9" font-weight="700" letter-spacing=".5" fill="' + c.stamp + '" fill-opacity=".8">' + c.label + '</text>' +
        '<polygon points="' + BAR.outline + '" fill="none" stroke="' + c.edge + '" stroke-width="1" stroke-linejoin="round"/>' +
        '<g clip-path="url(#' + id + 'c)"><rect class="ta-shine" x="-40" y="0" width="30" height="80" fill="url(#' + id + 's)" transform="skewX(-20)"/></g>' +
      '</g>' +
    '</svg>';
  }

  // Platinum ore: a faceted nugget in cool, bright white-blue tones.
  var ORE_OUTLINE = '24,52 30,30 48,16 70,14 90,26 98,46 86,62 58,68 36,64';
  var ORE_FACETS = [
    ['30,30 48,16 46,46', '#F4F7FA'],
    ['48,16 62,36 46,46', '#FFFFFF'],
    ['48,16 70,14 62,36', '#EEF2F6'],
    ['70,14 90,26 62,36', '#DCE3EA'],
    ['90,26 98,46 76,50 62,36', '#C7D1DB'],
    ['62,36 76,50 46,46', '#E8EDF2'],
    ['24,52 30,30 46,46', '#DDE4EB'],
    ['24,52 46,46 36,64', '#C9D2DC'],
    ['46,46 76,50 58,68 36,64', '#B7C2CE'],
    ['76,50 98,46 86,62', '#A9B5C2'],
    ['76,50 86,62 58,68', '#9DA9B7'],
  ];

  function sparkle(x, y, s, delay) {
    return '<path class="ta-spark" style="animation-delay:' + delay + 's" fill="#fff" d="M' + x + ' ' + (y - s) +
      ' L' + (x + s * 0.25) + ' ' + (y - s * 0.25) + ' L' + (x + s) + ' ' + y + ' L' + (x + s * 0.25) + ' ' + (y + s * 0.25) +
      ' L' + x + ' ' + (y + s) + ' L' + (x - s * 0.25) + ' ' + (y + s * 0.25) + ' L' + (x - s) + ' ' + y + ' L' + (x - s * 0.25) + ' ' + (y - s * 0.25) + ' Z"/>';
  }

  function ore() {
    var id = 'ta' + (++n);
    var facets = ORE_FACETS.map(function (f) {
      return '<polygon points="' + f[0] + '" fill="' + f[1] + '" stroke="#fff" stroke-opacity=".6" stroke-width=".6" stroke-linejoin="round"/>';
    }).join('');
    return '<svg viewBox="0 0 120 80" role="img" aria-label="Platinum ore">' +
      '<defs>' +
        '<linearGradient id="' + id + 's" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
        '<clipPath id="' + id + 'c"><polygon points="' + ORE_OUTLINE + '"/></clipPath>' +
      '</defs>' +
      '<ellipse class="ta-shadow" cx="60" cy="73" rx="38" ry="4.5" fill="#3C4044" opacity=".18"/>' +
      '<g class="ta-body">' +
        facets +
        '<polygon points="' + ORE_OUTLINE + '" fill="none" stroke="#8C98A6" stroke-width="1" stroke-linejoin="round"/>' +
        '<g clip-path="url(#' + id + 'c)"><rect class="ta-shine" x="-40" y="0" width="26" height="80" fill="url(#' + id + 's)" transform="skewX(-20)"/></g>' +
        sparkle(50, 24, 6, 0) + sparkle(80, 34, 4.5, 0.9) + sparkle(34, 44, 3.5, 1.7) +
      '</g>' +
    '</svg>';
  }

  var make = { silver: function () { return bar('silver'); }, gold: function () { return bar('gold'); }, platinum: ore };

  Array.prototype.forEach.call(document.querySelectorAll('.tier-art[data-art]'), function (el) {
    var f = make[el.getAttribute('data-art')];
    if (f) el.innerHTML = f();
  });
})();
