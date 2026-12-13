(function(){
  var toggle = document.getElementById('nav-toggle');
  var links = document.getElementById('nav-links');
  if (!toggle || !links) return;

  function openMenu(){
    links.classList.add('open');
    toggle.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
  }

  function closeMenu(){
    links.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', function(){
    if (links.classList.contains('open')){
      closeMenu();
    } else {
      openMenu();
    }
  });

  var navLinkEls = links.querySelectorAll('a');
  for (var i = 0; i < navLinkEls.length; i++){
    navLinkEls[i].addEventListener('click', closeMenu);
  }

  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', function(){
    if (window.innerWidth > 720) closeMenu();
  });
})();
