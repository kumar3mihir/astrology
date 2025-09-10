(function(){
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const cfg = window.APP_CONFIG || {};
  const number = (cfg.whatsappNumber || "").replace(/[^\d]/g, ""); // sanitize
  const pref = cfg.prefMessage || "Namaste! I want to join the ₹99 Jyotish Basics workshop.";

  // Build official wa.me URL with URL-encoded text
  function waUrl(msg){
    const enc = encodeURIComponent(msg);
    return number ? `https://wa.me/${number}?text=${enc}` : '#';
  }

  // Bind buttons
  const ids = ['joinNowBtn','workshopBtn','whatsBtn','contactWhatsBtn','footerWhats'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('href', waUrl(pref));
  });

  // Email subscription (static demo): validate and show feedback
  const form = document.getElementById('subscribeForm');
  const statusEl = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const email = (document.getElementById('email') || {}).value || '';
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!valid){
        statusEl.textContent = "Please enter a valid email.";
        statusEl.style.color = "#ef4444";
        return;
      }
      // In a static site, store locally and show success. Replace with your backend or form service later.
      try {
        const key = 'vv_subscribers';
        const list = JSON.parse(localStorage.getItem(key) || '[]');
        if (!list.includes(email)) list.push(email);
        localStorage.setItem(key, JSON.stringify(list));
      } catch(_){}
      statusEl.textContent = "Thanks! You’ll receive updates about future workshops.";
      statusEl.style.color = "#22c55e";
      form.reset();
    });
  }
})();

// Floating spark particles in hero
// (function(){
//   const layer = document.getElementById('sparkLayer');
//   if (!layer) return;

//   const SPARK_COUNT = window.matchMedia('(min-width: 900px)').matches ? 28 : 14;
//   const W = () => layer.clientWidth || window.innerWidth;
//   const H = () => layer.clientHeight || 380;

//   function makeSpark(){
//     const s = document.createElement('div');
//     s.className = 'spark';
//     resetSpark(s, true);
//     layer.appendChild(s);
//     animateSpark(s);
//   }

//   function resetSpark(s, first=false){
//     const x = Math.random() * W();
//     const y = first ? Math.random() * H() : (H() + 10); // start below if respawning
//     const scale = Math.random() * 1.2 + 0.6;
//     const duration = Math.random() * 12 + 12; // 12–24s
//     const driftX = (Math.random() - 0.5) * 60; // slight sideways drift
//     const delay = Math.random() * 4;
//     s.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
//     s.style.opacity = (Math.random() * 0.4 + 0.4).toFixed(2);
//     s.dataset.duration = duration;
//     s.dataset.drift = driftX;
//     s.dataset.delay = delay;
//   }

//   function animateSpark(s){
//     const start = performance.now() + (+s.dataset.delay * 1000);
//     const duration = +s.dataset.duration * 1000;

//     function frame(t){
//       const now = t || performance.now();
//       const elapsed = now - start;
//       if (elapsed < 0) { requestAnimationFrame(frame); return; }
//       let p = elapsed / duration;
//       if (p > 1) {
//         resetSpark(s, false);
//         animateSpark(s);
//         return;
//       }
//       // Easing for slight float
//       const ease = p < 0.5 ? (2*p*p) : (-1 + (4 - 2*p) * p);
//       const x = parseFloat(s.style.transform.match(/translate\\(([-\\d.]+)px, ([-\\d.]+)px\\)/)?.[1] || 0);
//       const y0 = parseFloat(s.style.transform.match(/translate\\(([-\\d.]+)px, ([-\\d.]+)px\\)/)?.[2] || 0);
//       const drift = +s.dataset.drift;
//       const nx = x + drift * (p - 0.5) * 2;
//       const ny = y0 - (H() + 40) * p;
//       s.style.transform = s.style.transform.replace(/translate\\([^)]+\\)/, `translate(${nx.toFixed(1)}px, ${ny.toFixed(1)}px)`);
//       s.style.opacity = (0.2 + 0.8 * (0.5 + 0.5 * Math.sin(now / 800 + Math.random()))).toFixed(2);
//       requestAnimationFrame(frame);
//     }
//     requestAnimationFrame(frame);
//   }

//   for (let i=0; i<SPARK_COUNT; i++) makeSpark();

//   // Recompute positions on resize
//   let rid;
//   window.addEventListener('resize', () => {
//     cancelAnimationFrame(rid);
//     rid = requestAnimationFrame(() => {
//       [...layer.children].forEach(resetSpark);
//     });
//   }, { passive:true });
// })();

// Floating spark particles in hero (robust numeric state)
(function(){
  const layer = document.getElementById('sparkLayer');
  if (!layer) return;

  const SPARK_COUNT = window.matchMedia('(min-width: 900px)').matches ? 28 : 14;

  function W(){ return layer.clientWidth || window.innerWidth; }
  function H(){ return layer.clientHeight || 380; }

  function seed(el, initial){
    el._x = Math.random() * W();
    el._y = initial ? Math.random() * H() : (H() + 10);
    el._scale = Math.random() * 1.2 + 0.6;
    el._dur = (Math.random() * 12 + 12) * 1000; // ms
    el._drift = (Math.random() - 0.5) * 60;
    el._delay = Math.random() * 4000; // ms
    el.style.transform = `translate(${el._x}px, ${el._y}px) scale(${el._scale})`;
    el.style.opacity = (Math.random() * 0.4 + 0.4).toFixed(2);
  }

  function animate(el){
    const start = performance.now() + el._delay;
    function frame(now){
      if (now < start) { requestAnimationFrame(frame); return; }
      const p = (now - start) / el._dur;
      if (p >= 1){
        seed(el, false);
        animate(el);
        return;
      }
      const nx = el._x + el._drift * (p - 0.5) * 2;
      const ny = el._y - (H() + 40) * p;
      el.style.transform = `translate(${nx.toFixed(1)}px, ${ny.toFixed(1)}px) scale(${el._scale})`;
      el.style.opacity = (0.35 + 0.45 * (0.5 + 0.5 * Math.sin(now / 800 + el._x))).toFixed(2);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  for (let i=0;i<SPARK_COUNT;i++){
    const d = document.createElement('div');
    d.className = 'spark';
    seed(d, true);
    layer.appendChild(d);
    animate(d);
  }

  // Optional: on resize, keep sparks within new width
  let rid;
  addEventListener('resize', () => {
    cancelAnimationFrame(rid);
    rid = requestAnimationFrame(() => {
      const w = W();
      [...layer.children].forEach(el => { el._x = Math.min(el._x, w - 2); });
    });
  }, { passive:true });
})();