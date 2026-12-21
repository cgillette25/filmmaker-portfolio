(function () {
  var box = document.getElementById('lightbox');
  var frame = document.getElementById('lightbox-frame');
  var titleEl = document.getElementById('lightbox-title');

  function open(id, title) {
    titleEl.textContent = title || '';
    frame.innerHTML =
      '<iframe src="https://www.youtube-nocookie.com/embed/' +
      encodeURIComponent(id) +
      '?autoplay=1&rel=0" title="' +
      (title || 'Video').replace(/"/g, '&quot;') +
      '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    box.setAttribute('data-open', 'true');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    box.setAttribute('data-open', 'false');
    frame.innerHTML = ''; // unmounting the iframe stops playback
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    var card = e.target.closest('[data-video]');
    if (card) {
      open(card.getAttribute('data-video'), card.getAttribute('data-title'));
      return;
    }
    if (e.target === box || e.target.id === 'lightbox-close') close();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
})();
