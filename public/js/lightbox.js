/* Video lightbox.
   The player is a native <dialog> opened with showModal(). The browser then
   moves focus into it, keeps Tab and Shift+Tab inside, makes the rest of the page
   inert, and closes it on Escape. This file adds the rest:
     - the iframe is created on open and removed on close (removing it stops playback)
     - focus goes back to the card that was clicked
     - clicking the dark area outside the player closes it */
(function () {
  var box = document.getElementById('lightbox');
  var frame = document.getElementById('lightbox-frame');
  var titleEl = document.getElementById('lightbox-title');
  var opener = null;

  if (!box || !frame || !titleEl) return;

  function open(card) {
    var id = card.getAttribute('data-video');
    var title = card.getAttribute('data-title') || 'Video';
    opener = card;

    titleEl.textContent = title;

    // build the player with DOM calls so nothing from the CMS is parsed as HTML
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
    iframe.title = title;
    iframe.setAttribute(
      'allow',
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
    );
    iframe.setAttribute('allowfullscreen', '');
    frame.textContent = '';
    frame.appendChild(iframe);

    document.body.style.overflow = 'hidden';
    if (typeof box.showModal === 'function') box.showModal();
    else box.setAttribute('open', ''); // very old browsers: still shows, without the focus trap

    // showModal() focuses the first control, which is the Close button
    var closeBtn = document.getElementById('lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  // runs for every way of closing: the button, Escape, a backdrop click
  box.addEventListener('close', function () {
    frame.textContent = ''; // unmounting the iframe stops playback
    document.body.style.overflow = '';
    if (opener && document.contains(opener)) opener.focus();
    opener = null;
  });

  document.addEventListener('click', function (e) {
    var card = e.target.closest('[data-video]');
    if (card) {
      open(card);
      return;
    }
    if (e.target === box || e.target.id === 'lightbox-close') {
      if (typeof box.close === 'function') box.close();
      else {
        box.removeAttribute('open');
        box.dispatchEvent(new Event('close'));
      }
    }
  });
})();
