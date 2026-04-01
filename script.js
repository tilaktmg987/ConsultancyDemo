// ── CUSTOM CURSOR ──
const cursorDot = document.querySelector('.cursor-dot');

if(cursorDot) {
  let mouseX = 0, mouseY = 0;
  
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // Dot follows instantly
    cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
  });

  // Hover effect on interactive elements
  const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, .fi-q, .menu-btn');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
      cursorDot.classList.remove('cursor-hover');
    });
  });
}

// ── NAV STICKY ──
window.addEventListener('scroll',()=>document.getElementById('nav').classList.toggle('s',scrollY>30));

// ── 3D TILT CARDS ──
document.querySelectorAll('.dc').forEach(card=>{
  const inner = card.querySelector('.dc-inner');
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=((e.clientX-r.left)/r.width-.5)*15;
    const y=-((e.clientY-r.top)/r.height-.5)*15;
    inner.style.transform=`perspective(1000px) rotateX(${y}deg) rotateY(${x}deg) scale3d(1.01,1.01,1.01)`;
  });
  card.addEventListener('mouseleave',()=>{
    inner.style.transform='perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)';
    inner.style.transition='transform .5s cubic-bezier(.25,.46,.45,.94)';
  });
  card.addEventListener('mouseenter',()=>{inner.style.transition='transform .1s ease';});
});

// ── HERO 3D TILT ──
const heroRight = document.querySelector('.hero-right');
const hrWrap = document.querySelector('.hr-img-wrap');
if(heroRight && hrWrap) {
  heroRight.addEventListener('mousemove', e => {
    const r = heroRight.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 20;
    const y = -((e.clientY - r.top) / r.height - 0.5) * 20;
    hrWrap.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg) scale3d(1.02, 1.02, 1.02)`;
  });
  heroRight.addEventListener('mouseleave', () => {
    hrWrap.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    hrWrap.style.transition = 'transform .5s cubic-bezier(.25,.46,.45,.94)';
  });
  heroRight.addEventListener('mouseenter', () => { hrWrap.style.transition = 'transform .1s ease'; });
}

// ── SCROLL REVEAL ──
const ro=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});},{threshold:.1});
document.querySelectorAll('.rv').forEach(el=>ro.observe(el));

// ── COUNTER ──
function countEl(el){const t=+el.dataset.t,st=t/(1500/16);let c=0;const i=setInterval(()=>{c=Math.min(c+st,t);el.textContent=Math.floor(c).toLocaleString();if(c>=t)clearInterval(i);},16);}
const co=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){countEl(e.target);co.unobserve(e.target);}});},{threshold:.5});
document.querySelectorAll('.cu').forEach(el=>co.observe(el));

// ── FAQ ──
document.querySelectorAll('.fi').forEach(item=>{
  item.querySelector('.fi-q').addEventListener('click',()=>{
    const open=item.classList.contains('op');
    document.querySelectorAll('.fi').forEach(i=>{i.classList.remove('op');i.querySelector('.fi-a').style.maxHeight='0';});
    if(!open){item.classList.add('op');const a=item.querySelector('.fi-a');a.style.maxHeight=a.scrollHeight+'px';}
  });
});

// ── POPUP (EXIT-INTENT) ──
const popOv = document.getElementById('popOv');
if(popOv && !sessionStorage.getItem('pw')) {
  // Trigger on exit intent (mouse moving up out of viewport)
  const exitIntent = (e) => {
    if (e.clientY < 10) {
      popOv.classList.add('show');
      sessionStorage.setItem('pw','1');
      document.removeEventListener('mouseout', exitIntent);
    }
  };
  document.addEventListener('mouseout', exitIntent);
  
  // Fallback after 30 seconds
  setTimeout(()=>{
    if(!sessionStorage.getItem('pw')) {
      popOv.classList.add('show');
      sessionStorage.setItem('pw','1');
      document.removeEventListener('mouseout', exitIntent);
    }
  }, 30000);
}
document.getElementById('popX').addEventListener('click',()=>document.getElementById('popOv').classList.remove('show'));
document.getElementById('popOv').addEventListener('click',e=>{if(e.target===document.getElementById('popOv'))document.getElementById('popOv').classList.remove('show');});

// ── MOBILE MENU ──
const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

function closeMenu() {
  menuBtn.classList.remove('active');
  navMenu.classList.remove('active');
}

if(menuBtn) {
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    menuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if(navMenu && navMenu.classList.contains('active') && !navMenu.contains(e.target) && e.target !== menuBtn) {
    closeMenu();
  }
});

// Close menu when a direct nav link (non-dropdown) is clicked
document.querySelectorAll('.nr > li:not(.has-drop) > a').forEach(link => {
  link.addEventListener('click', () => {
    if(window.innerWidth <= 1024) closeMenu();
  });
});

document.querySelectorAll('.has-drop > a').forEach(link => {
  link.addEventListener('click', (e) => {
    if(window.innerWidth <= 1024) {
      e.preventDefault();
      link.parentElement.classList.toggle('open');
    }
  });
});

// ── MAGNETIC BUTTONS ──
document.querySelectorAll('.btn-primary, .btn-sec, .float-cta').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.02)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

// ── BENTO 3D HOVER ──
document.querySelectorAll('.bt').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=((e.clientX-r.left)/r.width-.5)*10;
    const y=-((e.clientY-r.top)/r.height-.5)*10;
    card.style.transform=`perspective(1000px) rotateX(${y}deg) rotateY(${x}deg) scale3d(1.02,1.02,1.02) translateY(-8px)`;
  });
  card.addEventListener('mouseleave',()=>{
    card.style.transform='';
  });
});

// ── MARQUEE: pure CSS animation (no JS override needed) ──

// ── 3D HERO PARTICLES (THREE.JS) ──
const hc = document.getElementById('heroCanvas');
if(hc && window.THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, hc.clientWidth/hc.clientHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true});
  renderer.setSize(hc.clientWidth, hc.clientHeight);
  hc.appendChild(renderer.domElement);

  const geom = new THREE.BufferGeometry();
  const count = 400; // lots of particles!
  const pos = new Float32Array(count * 3);
  for(let i=0; i<count*3; i++) pos[i] = (Math.random() - 0.5) * 15;
  geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  
  // Custom glowing texture simulation
  const mat = new THREE.PointsMaterial({
    size: 0.08, 
    color: 0xF37021, // vibrant orange
    transparent: true, 
    opacity: 0.8,
    blending: THREE.AdditiveBlending
  });
  const mesh = new THREE.Points(geom, mat);
  scene.add(mesh);
  camera.position.z = 4;

  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  const anim = () => {
    requestAnimationFrame(anim);
    mesh.rotation.y += 0.001;
    mesh.rotation.x += 0.0005;
    // Follow mouse gently
    camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
    camera.position.y += (mouseY * 0.5 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  };
  anim();

  window.addEventListener('resize', () => {
    if(!hc) return;
    camera.aspect = hc.clientWidth / hc.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(hc.clientWidth, hc.clientHeight);
  });
}

// ── FORMS SUBMIT (WHATSAPP INTEGRATION) ──
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.classList.add('is-submitted');
    
    let messageBody = "Hello Pathways! I would like to book a free consultation.\n\n*My Details:*\n";
    const formGroups = form.querySelectorAll('.fg');
    
    let userName = "";

    formGroups.forEach(fg => {
      const label = fg.querySelector('label');
      const input = fg.querySelector('input, select, textarea');
      if (label && input && input.value.trim() !== "") {
        const labelText = label.innerText.trim();
        messageBody += `*${labelText}:* ${input.value.trim()}\n`;
        
        if (!userName && (labelText.toLowerCase().includes('first name') || labelText.toLowerCase().includes('your name'))) {
          userName = input.value.trim();
        }
      }
    });

    const successMsg = form.querySelector('.form-success-msg');
    if (successMsg) {
      if (userName) {
        if (form.id === 'contactForm') {
          successMsg.innerText = `Thank you, ${userName}! We will call you within 24 hours. 😊`;
        } else {
          successMsg.innerText = `Thank you, ${userName}! We have received your request! 😊`;
        }
      } else {
        if (form.id === 'contactForm') {
          successMsg.innerText = `Thank you! We will call you within 24 hours. 😊`;
        } else {
          successMsg.innerText = `Thank you! We have received your request! 😊`;
        }
      }
    }

    const waUrl = `https://wa.me/9779749722138?text=${encodeURIComponent(messageBody)}`;
    window.open(waUrl, '_blank');

    // Proceed with original UI behavior
    setTimeout(() => {
      if(form.id === 'popForm') {
        setTimeout(() => document.getElementById('popOv').classList.remove('show'), 3000);
      }
    }, 100);
  });
});

// ── BACK TO TOP BUTTON ──
const b2tBtn = document.getElementById('b2tBtn');
if (b2tBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 200) b2tBtn.classList.add('show');
    else b2tBtn.classList.remove('show');
  }, {passive:true});
  
  b2tBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ── DYNAMIC GLARE (Destination Cards) ──
document.querySelectorAll('.dc').forEach(card => {
  let shine = card.querySelector('.dc-shine');
  if(!shine) {
    shine = document.createElement('div');
    shine.className = 'dc-shine';
    shine.style.position = 'absolute';
    shine.style.top = '0'; shine.style.left = '0';
    shine.style.width = '100%'; shine.style.height = '100%';
    shine.style.background = 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 60%)';
    shine.style.opacity = '0';
    shine.style.pointerEvents = 'none';
    shine.style.transition = 'opacity 0.3s ease';
    shine.style.mixBlendMode = 'overlay';
    const sky = card.querySelector('.dc-sky');
    if(sky) sky.appendChild(shine);
  }
  
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if(shine) {
      shine.style.opacity = '1';
      shine.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 60%)`;
    }
  });
  card.addEventListener('mouseleave', () => {
    if(shine) shine.style.opacity = '0';
  });
});