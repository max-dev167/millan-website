// Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach(el => io.observe(el));
 
  // Welcome popup — shows after 2.5s, once per session
  window.addEventListener('load', () => {
    if (sessionStorage.getItem('popup_shown')) return;
    setTimeout(() => {
      document.getElementById('welcome-popup').classList.add('show');
      sessionStorage.setItem('popup_shown', '1');
    }, 2500);
  });
 
  function closePopup() {
    document.getElementById('welcome-popup').classList.remove('show');
  }

  
  // Process steps
  const stepObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.2 });
  document.querySelectorAll('.process-step').forEach((s, i) => {
    s.style.transitionDelay = (i * 0.12) + 's';
    stepObs.observe(s);
  });
 
 
  function closePopup() {
    document.getElementById('welcome-popup').classList.remove('show');
  }

 