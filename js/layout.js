document.addEventListener("DOMContentLoaded", () => {
  // Load header và footer
  const loadComponent = (id, file) => {
    fetch(file)
      .then(res => res.text())
      .then(html => document.getElementById(id).innerHTML = html);
  };

loadComponent("header-placeholder", "components/header.html");
loadComponent("footer-placeholder", "components/footer.html");

  // Chờ header load xong để thêm sự kiện menu
  setTimeout(() => {
    const menuBtn = document.getElementById("openMenu");
    const closeBtn = document.getElementById("closeMenu");
    const overlay = document.getElementById("menuOverlay");
    const panel = document.getElementById("menuPanel");

    if (menuBtn && closeBtn && overlay && panel) {
      menuBtn.addEventListener("click", () => {
        overlay.classList.add("active");
        panel.classList.add("active");
      });

      const closeMenu = () => {
        overlay.classList.remove("active");
        panel.classList.remove("active");
      };

      closeBtn.addEventListener("click", closeMenu);
      overlay.addEventListener("click", closeMenu);
    }
  }, 500);
});
    const openBtn = document.getElementById('openMenu');
    const closeBtn = document.getElementById('closeMenu');
    const overlay = document.getElementById('menuOverlay');
    const panel = document.getElementById('menuPanel');

    function openMenu() {
      overlay.classList.add('active');
      panel.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    
    function closeMenu() {
      overlay.classList.remove('active');
      panel.classList.remove('active');
      document.body.style.overflow = 'auto';
    }

    openBtn.addEventListener('click', openMenu);
    overlay.addEventListener('click', closeMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);

    /* --------- Scroll reveal --------- */
    const watches = document.querySelectorAll('.watch');
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e => { 
        if(e.isIntersecting) {
          e.target.classList.add('is-visible');
          // Staggered animation for multiple watches
          if(e.target.classList.contains('watch--gold')) {
            e.target.style.transitionDelay = '0.1s';
          } else {
            e.target.style.transitionDelay = '0.3s';
          }
        }
      });
    },{threshold:.2});
    watches.forEach(w=>io.observe(w));

    /* --------- Parallax + motion blur on scroll --------- */
    let lastY = window.scrollY, v = 0;
    function onScroll(){
      const y = window.scrollY;
      v = (y - lastY); lastY = y;

      // clamp velocity & map to blur (0 -> 2.8px)
      const blur = Math.min(2.8, Math.max(0, Math.abs(v) * 0.06));
      watches.forEach(el=>{
        el.style.setProperty('--blur', blur.toFixed(2)+'px');
        const speed = el.classList.contains('watch--gold') ? 0.25 : 0.45;
        const ty = y * speed;               // parallax vertical
        const tx = Math.sin(y * 0.002)*6;   // slight drift
        el.style.setProperty('--ty', ty+'px');
        el.style.setProperty('--tx', tx+'px');
      });
      requestAnimationFrame(()=>watches.forEach(el=>el.style.setProperty('--blur','0px'))); // ease blur back
    }
    document.addEventListener('scroll', onScroll, {passive:true});

    /* --------- Pointer tilt for a premium "float" effect --------- */
    const stage = document.querySelector('.stage');
    stage.addEventListener('pointermove', (e)=>{
      const r = stage.getBoundingClientRect();
      const cx = e.clientX - (r.left + r.width/2);
      const cy = e.clientY - (r.top + r.height/2);
      const rx = (cy / (r.height/2)) * -6;  // rotateX
      const ry = (cx / (r.width/2)) * 6;    // rotateY
      watches.forEach(el=>{
        el.style.setProperty('--rx', rx.toFixed(2)+'deg');
        el.style.setProperty('--ry', ry.toFixed(2)+'deg');
      });
    });
    stage.addEventListener('pointerleave', ()=>{
      watches.forEach(el=>{
        el.style.setProperty('--rx','0deg');
        el.style.setProperty('--ry','0deg');
      });
    });

    /* --------- Watch click effect --------- */
    watches.forEach(watch => {
      watch.addEventListener('click', function() {
        this.style.transform = 'scale(1.05)';
        setTimeout(() => {
          this.style.transform = '';
        }, 300);
      });
    });

    /* --------- Hottest items animation --------- */
    const hottestItems = document.querySelectorAll('.hottest-item');
    const itemObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    hottestItems.forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      itemObserver.observe(item);
    });

    