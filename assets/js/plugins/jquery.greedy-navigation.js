/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav .greedy-nav__toggle');
var $langToggle = $('#lang-toggle');
var $vlinks = $('#site-nav .visible-links');
var $hlinks = $('#site-nav .hidden-links');

function setMenuOpen(open) {
  $hlinks.toggleClass('hidden', !open);
  $btn.toggleClass('close', open).attr('aria-expanded', String(open));
}

function updateNav() {
  // Measure the current labels afresh, including after a language change.
  $vlinks.append($hlinks.children());
  $btn.addClass('hidden');
  const gap = parseFloat(getComputedStyle($nav[0]).columnGap);
  const available = $nav.width() - $langToggle.outerWidth() - gap;
  if ($vlinks.outerWidth() > available) {
    $btn.removeClass('hidden');
    const remaining = available - $btn.outerWidth() - gap;
    while ($vlinks.outerWidth() > remaining) {
      const last = $vlinks.children(':not(.persist)').last();
      if (!last.length) break;
      last.prependTo($hlinks);
    }
  }
  if (!$hlinks.children().length) setMenuOpen(false);
  $btn.attr('count', $hlinks.children().length);
  $('body').css('padding-top', $('.masthead').outerHeight());
}

$(window).on('resize load', updateNav);
$btn.on('click', () => setMenuOpen($hlinks.hasClass('hidden')));
$(document).on('click', event => {
  if (!event.target.closest('#site-nav')) setMenuOpen(false);
});
$nav.on('keydown', event => {
  if (event.key === 'Escape' && !$hlinks.hasClass('hidden')) {
    setMenuOpen(false);
    $btn.trigger('focus');
  }
});
