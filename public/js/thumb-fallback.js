/* YouTube thumbnail fallback.
   maxresdefault only exists for videos uploaded at high enough resolution,
   so Shorts and older uploads 404 and show a broken image. Two failure
   modes to catch: a real 404 (fires error) and a 120x90 grey placeholder
   served with a 200 (fires load, never error). hqdefault always exists. */
(function () {
  var SIZES = ['maxresdefault', 'sddefault', 'hqdefault'];

  function stepDown(img) {
    var next = Number(img.getAttribute('data-yt-step') || 0) + 1;
    if (next >= SIZES.length) return; // hqdefault is the floor
    img.setAttribute('data-yt-step', String(next));
    img.src = 'https://i.ytimg.com/vi/' + img.getAttribute('data-yt') + '/' + SIZES[next] + '.jpg';
  }

  function isThumb(el) {
    return el && el.tagName === 'IMG' && el.hasAttribute('data-yt');
  }

  // the error event does not bubble, so listen during capture
  document.addEventListener('error', function (e) {
    if (isThumb(e.target)) stepDown(e.target);
  }, true);

  document.addEventListener('load', function (e) {
    if (isThumb(e.target) && e.target.naturalWidth > 0 && e.target.naturalWidth <= 120) {
      stepDown(e.target);
    }
  }, true);
})();
