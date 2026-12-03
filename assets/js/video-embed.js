/* ==========================================================================
   Click-to-play YouTube embeds for case study pages.
   Markup: <figure class="cs-video"><a class="cs-video-poster" data-yt="VIDEO_ID"
           href="https://www.youtube.com/watch?v=VIDEO_ID">…</a><figcaption>…</figcaption></figure>
   Without JavaScript the poster is a plain link to YouTube. With it, a click
   swaps the poster for a privacy-enhanced (youtube-nocookie) player, so no
   YouTube code or cookies load until a visitor chooses to watch.
   ========================================================================== */
(function () {
  document.querySelectorAll('.cs-video-poster[data-yt]').forEach(function (poster) {
    poster.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      var id = poster.getAttribute('data-yt');
      var title = poster.getAttribute('data-title') || 'YouTube video';
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
      frame.title = title;
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      frame.allowFullscreen = true;
      frame.className = 'cs-video-frame';
      poster.replaceWith(frame);
      frame.focus();
    });
  });
})();
