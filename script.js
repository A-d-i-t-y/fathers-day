// ---------- DATA: Memory Galaxy images + captions ----------
const galaxyData = [
  { src:"assets/images/WhatsApp_Image_2026-06-21_at_2_38_44_PM.jpeg", cap:"Yeh photo sirf ek photo nahi… yeh poori mehnat ka result hai." },
  { src:"assets/images/WhatsApp_Image_2026-06-21_at_2_38_45_PM.jpeg", cap:"Jab bhi dekhta hoon… proud feel hota hai." },
  { src:"assets/images/WhatsApp_Image_2026-06-21_at_2_00_21_PM.jpeg", cap:"Khush rehna bhi aapse hi seekha." },
  { src:"assets/images/WhatsApp_Image_2026-06-21_at_2_00_21_PM__3_.jpeg", cap:"Papa ke saath khade hoke lagta tha sab theek hai." },
  { src:"assets/images/WhatsApp_Image_2026-06-21_at_2_39_05_PM.jpeg", cap:"Har safar mei aap saath rahe — chahe kahin bhi ho." },
  { src:"assets/images/WhatsApp_Image_2026-06-21_at_2_39_28_PM.jpeg", cap:"Apno ke saath har pal khaas ban jaata hai." },
  { src:"assets/images/WhatsApp_Image_2026-06-21_at_2_00_21_PM__1_.jpeg", cap:"Aapki muskaan mei poora ghar khush rehta hai." },
  { src:"assets/images/WhatsApp_Image_2026-06-21_at_2_38_45_PM__1_.jpeg", cap:"Teeno bhai aapke saaye mei bade hue." },
  { src:"assets/images/WhatsApp_Image_2026-06-21_at_2_00_22_PM.jpeg", cap:"Vardi mei bhi, ghar mei bhi — wahi izzat, wahi simplicity." },
  { src:"assets/images/WhatsApp_Image_2026-06-21_at_2_39_05_PM__1_.jpeg", cap:"Aapne kabhi khud ke liye nahi socha." },
];

// ---------- TAP TO BEGIN ----------
const tapOverlay = document.getElementById('tapOverlay');
const tapBtn = document.getElementById('tapBtn');
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

function startExperience(){
  tapOverlay.classList.add('hidden');
  bgMusic.volume = 0.5;
  bgMusic.play().then(()=>{
    musicToggle.classList.add('playing');
  }).catch(()=>{ /* autoplay blocked, user can use toggle */ });
}

// try autoplay immediately
window.addEventListener('load', ()=>{
  bgMusic.volume = 0.5;
  bgMusic.play().then(()=>{
    tapOverlay.classList.add('hidden');
    musicToggle.classList.add('playing');
  }).catch(()=>{
    // show tap overlay (already visible by default)
  });
});

tapBtn.addEventListener('click', startExperience);

musicToggle.addEventListener('click', ()=>{
  if(bgMusic.paused){
    bgMusic.play();
    musicToggle.classList.add('playing');
  } else {
    bgMusic.pause();
    musicToggle.classList.remove('playing');
  }
});

// ---------- BUILD GALAXY GRID ----------
const galaxyGrid = document.getElementById('galaxyGrid');
galaxyData.forEach(item=>{
  const card = document.createElement('div');
  card.className = 'galaxy-card';
  card.innerHTML = `<img src="${item.src}" alt="memory" loading="lazy">
                     <div class="galaxy-caption">${item.cap}</div>`;
  galaxyGrid.appendChild(card);
});

// ---------- FINALE COLLAGE ----------
const finaleCollage = document.getElementById('finaleCollage');
galaxyData.slice(0,10).forEach(item=>{
  const img = document.createElement('img');
  img.src = item.src;
  finaleCollage.appendChild(img);
});

// ---------- SCROLL REVEAL (IntersectionObserver) ----------
const revealTargets = document.querySelectorAll('.reveal, .chapter, .galaxy-card, .unsaid-card, .letter-paper');
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('show');
    }
  });
},{threshold:0.18});
revealTargets.forEach(el=>obs.observe(el));

// staggered reveal for hero text on load
window.addEventListener('load', ()=>{
  document.querySelectorAll('.hero .reveal').forEach((el,i)=>{
    setTimeout(()=>el.classList.add('show'), 300 + i*350);
  });
});

// ---------- DOT NAV ----------
const sections = document.querySelectorAll('.section');
const dotnav = document.getElementById('dotnav');
sections.forEach((sec,i)=>{
  const dot = document.createElement('span');
  dot.addEventListener('click', ()=> sec.scrollIntoView({behavior:'smooth'}));
  dotnav.appendChild(dot);
});
const dots = dotnav.querySelectorAll('span');
const navObs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const idx = Array.from(sections).indexOf(e.target);
      dots.forEach(d=>d.classList.remove('active'));
      if(dots[idx]) dots[idx].classList.add('active');
    }
  });
},{threshold:0.5});
sections.forEach(s=>navObs.observe(s));

// ---------- STARS POPUP ----------
const stars = document.querySelectorAll('.star');
const starPopup = document.getElementById('starPopup');
stars.forEach(star=>{
  star.addEventListener('click', ()=>{
    starPopup.textContent = star.getAttribute('data-lesson');
    starPopup.classList.add('show');
  });
});

// ---------- PARTICLES (floating memory dust) ----------
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let particles = [];
const PCOUNT = window.innerWidth < 700 ? 35 : 70;
for(let i=0;i<PCOUNT;i++){
  particles.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*1.8 + 0.4,
    speedY: Math.random()*0.3 + 0.05,
    speedX: (Math.random()-0.5)*0.15,
    alpha: Math.random()*0.5 + 0.2
  });
}
function animateParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p=>{
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle = `rgba(212,175,106,${p.alpha})`;
    ctx.fill();
    p.y -= p.speedY;
    p.x += p.speedX;
    if(p.y < -10){ p.y = canvas.height + 10; p.x = Math.random()*canvas.width; }
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ---------- CONFETTI on finale ----------
const confettiCanvas = document.getElementById('confetti');
const cctx = confettiCanvas.getContext('2d');
let confettiPieces = [];
let confettiStarted = false;

function sizeConfettiCanvas(){
  const finale = document.getElementById('finale');
  confettiCanvas.width = finale.offsetWidth;
  confettiCanvas.height = finale.offsetHeight;
}
window.addEventListener('resize', sizeConfettiCanvas);

function startConfetti(){
  if(confettiStarted) return;
  confettiStarted = true;
  sizeConfettiCanvas();
  const colors = ['#d4af6a','#f0d9a8','#e08a3c','#fff7e0'];
  for(let i=0;i<60;i++){
    confettiPieces.push({
      x: Math.random()*confettiCanvas.width,
      y: -20 - Math.random()*200,
      r: Math.random()*5+3,
      speed: Math.random()*1.5+0.8,
      color: colors[Math.floor(Math.random()*colors.length)],
      drift: (Math.random()-0.5)*1
    });
  }
  animateConfetti();
}
function animateConfetti(){
  cctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
  confettiPieces.forEach(p=>{
    cctx.beginPath();
    cctx.fillStyle = p.color;
    cctx.fillRect(p.x,p.y,p.r,p.r*1.6);
    p.y += p.speed;
    p.x += p.drift;
    if(p.y > confettiCanvas.height) p.y = -10;
  });
  requestAnimationFrame(animateConfetti);
}

const finaleObs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting) startConfetti();
  });
},{threshold:0.3});
finaleObs.observe(document.getElementById('finale'));
