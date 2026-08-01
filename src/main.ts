import './index.css';

// Declare global types for inline HTML onclick handlers
declare global {
  interface Window {
    nextScreen: () => void;
    goToScreen: (n: number) => void;
    enableDateBtn: () => void;
    fireConfetti: () => void;
    showSecretPopup: () => void;
  }
}

// Global State
let currentScreen = 1;
let galleryInterval: number | null = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  window.goToScreen(1);
});

// Particles Engine
function initParticles() {
  const particlesContainer = document.getElementById('particles');
  if (!particlesContainer) return;

  setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'heart-particle';
    heart.innerText = '❤️';
    // Randomize properties
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 5 + 5) + 's'; // 5 to 10 seconds
    heart.style.fontSize = (Math.random() * 15 + 10) + 'px'; // 10px to 25px
    heart.style.opacity = (Math.random() * 0.4 + 0.1).toString();
    
    particlesContainer.appendChild(heart);
    
    // Cleanup
    setTimeout(() => heart.remove(), 10000);
  }, 400); // Spawn a heart every 400ms
}

// Navigation Logic
window.nextScreen = () => window.goToScreen(currentScreen + 1);

window.goToScreen = (n: number) => {
  const app = document.getElementById('app');
  if (!app) return;

  // Cleanup potential intervals from previous screens
  if (galleryInterval) {
    clearInterval(galleryInterval);
    galleryInterval = null;
  }
  
  // Fade out current screen if it exists
  const current = document.querySelector('.screen.active');
  if (current) {
    current.classList.remove('active');
    current.classList.add('exit');
    
    setTimeout(() => {
      current.remove();
      currentScreen = n;
      renderScreen(n, app);
    }, 800); // Matches CSS transition duration
  } else {
    currentScreen = n;
    renderScreen(n, app);
  }
};

// Screen Renderers
function renderScreen(n: number, container: HTMLElement) {
  const screen = document.createElement('div');
  screen.className = 'screen';
  screen.id = `screen-${n}`;

  let html = '';

  switch(n) {
    case 1:
      html = `
        <div class="glass-card">
            <h1>Hey Beautiful ❤️</h1>
            <p>I've been planning a little surprise for you...</p>
            <button class="btn mt-4" onclick="nextScreen()">Start the Journey</button>
        </div>
      `;
      break;

    case 2:
      html = `
        <div class="glass-card">
            <h2>Before we begin...</h2>
            <p>I need you to answer a few tiny questions.</p>
            <button class="btn mt-4" onclick="nextScreen()">I'm Ready</button>
        </div>
      `;
      break;

    case 3:
      html = `
        <div class="glass-card">
            <h2>Can you choose today's date?</h2>
            <input type="date" id="datePicker" class="date-input" onchange="enableDateBtn()">
            <button class="btn mt-6" id="dateBtn" style="opacity: 0.5; pointer-events: none;" onclick="nextScreen()">Continue</button>
        </div>
      `;
      window.enableDateBtn = () => {
        const btn = document.getElementById('dateBtn');
        if (btn) {
          btn.style.opacity = '1';
          btn.style.pointerEvents = 'all';
        }
      };
      break;

    case 4:
      html = `
        <div class="glass-card">
            <h2>Do you know what's special about today?</h2>
            <div class="btn-group">
                <button class="btn" onclick="nextScreen()">❤️ Yes</button>
                <button class="btn" onclick="nextScreen()">🤔 No</button>
            </div>
        </div>
      `;
      break;

    case 5:
      html = `
        <div class="glass-card">
            <h2 id="loadingText" class="loading-text">Checking Calendar...</h2>
            <div class="loader">
                <div class="dot"></div>
                <div class="dot"></div>
                <div class="dot"></div>
            </div>
        </div>
      `;
      break;

    case 6:
      // Countdown
      html = `<h1 id="countdownText" class="zoom-num">3</h1>`;
      break;

    case 7:
      html = `
        <div class="glass-card" style="width: 500px;">
            <h1 class="reveal-title">❤️ HAPPY NATIONAL GIRLFRIEND DAY ❤️</h1>
            <button class="btn mt-6" onclick="nextScreen()">There's Something More...</button>
        </div>
      `;
      break;

    case 8:
      html = `
        <div class="glass-card letter-card">
            <div class="letter-scroll-area">
                <p id="typewriterText" class="letter-text"></p>
            </div>
            <div class="text-center" style="margin-top: auto; padding-top: 1rem; border-top: 1px solid rgba(255, 255, 255, 0.3);">
              <button class="btn" id="letterBtn" style="opacity: 0; pointer-events: none; transition: opacity 0.5s;" onclick="nextScreen()">Continue</button>
            </div>
        </div>
      `;
      break;

    case 9:
      html = `
        <div class="glass-card" id="secretMainCard">
            <h2 style="margin-bottom: 2rem;">Wait for it...</h2>
            <button class="secret-link" onclick="showSecretPopup()">Don't Click Here 😏</button>
        </div>
        
        <div class="glass-card" id="secretPopupCard" style="display: none; opacity: 0; transform: scale(0.8); transition: all 0.5s ease; position: absolute;">
            <h2 style="font-size: 1.5rem;">😂 I knew you would click!</h2>
            <p id="secretRevealText" style="opacity: 0; transition: opacity 1s ease; margin-top: 1rem;">❤️ That's one of the reasons I love you...<br>You're always curious.</p>
            <button class="btn mt-4" id="secretBtn" style="opacity: 0; pointer-events: none; transition: opacity 0.5s ease;" onclick="nextScreen()">Next Surprise</button>
        </div>
      `;
      window.showSecretPopup = () => {
        const main = document.getElementById('secretMainCard');
        const popup = document.getElementById('secretPopupCard');
        if(main && popup) {
          main.style.opacity = '0';
          setTimeout(() => {
            main.style.display = 'none';
            popup.style.display = 'block';
            void popup.offsetWidth;
            popup.style.opacity = '1';
            popup.style.transform = 'scale(1)';
            
            setTimeout(() => {
              const reveal = document.getElementById('secretRevealText');
              if(reveal) reveal.style.opacity = '1';
              
              setTimeout(() => {
                const btn = document.getElementById('secretBtn');
                if(btn) {
                  btn.style.opacity = '1';
                  btn.style.pointerEvents = 'all';
                }
              }, 1000);
            }, 1000);
          }, 300);
        }
      };
      break;

    case 10:
      html = `
        <div class="glass-card">
            <h1 class="reveal-title" style="font-size: 2rem;">❤️ Love Meter</h1>
            <div style="font-size: 3.5rem; font-weight: bold; color: #ff5277; margin: 1.5rem 0; font-family: 'Montserrat', sans-serif; transition: transform 0.2s;" id="loveMeterText">0%</div>
            <div id="loveMeterMessage" style="opacity: 0; transition: opacity 1s ease; font-size: 1.2rem; color: #c2185b; margin-bottom: 1.5rem; font-weight: 500;">Error...<br>Too much love detected. ❤️</div>
            <button class="btn" id="loveMeterBtn" style="opacity: 0; pointer-events: none; transition: opacity 0.5s ease;" onclick="nextScreen()">Calculate Again</button>
        </div>
      `;
      break;

    case 11:
      html = `
        <div class="glass-card" style="min-height: 300px; display: flex; flex-direction: column; justify-content: center;">
            <h1 class="reveal-title" style="font-size: 2rem; margin-bottom: 0;">Love Calculator</h1>
            <div id="calcDisplay" style="font-size: 1.2rem; color: #ad1457; min-height: 140px; display: flex; flex-direction: column; justify-content: center; align-items: center; margin: 1.5rem 0;">
              <span class="calc-text" id="calcLine1" style="margin-bottom: 0.5rem;"></span>
              <span class="calc-text" id="calcLine2" style="margin-bottom: 0.5rem;"></span>
              <span class="calc-text" id="calcLine3" style="font-weight: 600; font-size: 1.5rem; color: #d81b60; margin-top: 0.5rem;"></span>
            </div>
            <div class="text-center">
              <button class="btn" id="calcBtn" style="opacity: 0; pointer-events: none; transition: opacity 0.5s ease;" onclick="nextScreen()">One Final Surprise</button>
            </div>
        </div>
      `;
      break;

    case 12:
      html = `
        <div style="position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
            <h2 id="final-text" class="fade-text">One Last Thing...</h2>
            <div id="final-content" style="display:none; flex-direction:column; align-items:center; opacity: 0;">
                <div class="glowing-heart">❤️</div>
                <h1 class="reveal-title mt-2 text-center" style="font-size: 2rem;">Happy National<br>Girlfriend Day</h1>
                <button class="btn mt-6" onclick="goToScreen(1)">Replay Surprise</button>
            </div>
        </div>
      `;
      break;
  }

  screen.innerHTML = html;
  container.appendChild(screen);

  // Force reflow for transitions
  void screen.offsetWidth;
  screen.classList.add('active');

  // Trigger post-render logic
  handlePostRender(n);
}

function handlePostRender(n: number) {
  if (n === 5) {
    const texts = [
      "Looking for today's special event...",
      "Almost there...",
      "Preparing your surprise..."
    ];
    let idx = 0;
    const textEl = document.getElementById('loadingText');
    
    const interval = setInterval(() => {
      if (textEl && idx < texts.length) {
        textEl.style.opacity = '0';
        setTimeout(() => {
          if (textEl) {
            textEl.innerText = texts[idx++];
            textEl.style.opacity = '1';
          }
        }, 400); // Wait for fade out
      }
    }, 1200);

    // Auto advance after 4.8 seconds
    setTimeout(() => {
      clearInterval(interval);
      window.nextScreen();
    }, 4800);
  }

  else if (n === 6) {
    const overlay = document.getElementById('dark-overlay');
    const numEl = document.getElementById('countdownText');
    if (!overlay || !numEl) return;
    
    let count = 3;
    numEl.classList.add('zoom-anim');
    
    const intv = setInterval(() => {
      count--;
      if (count > 0) {
        // Reset animation
        numEl.classList.remove('zoom-anim');
        void numEl.offsetWidth;
        numEl.classList.add('zoom-anim');
        numEl.innerText = count.toString();
        
        // Gradually darken
        overlay.style.backgroundColor = `rgba(0,0,0,${0.25 * (4 - count)})`;
      } else {
        clearInterval(intv);
        overlay.style.backgroundColor = 'rgba(0,0,0,0)'; // reset overlay
        window.nextScreen();
      }
    }, 1000);
  }

  else if (n === 7) {
    window.fireConfetti();
  }

  else if (n === 8) {
    const letterText = `My Dearest Jaan ❤️

Happy National Girlfriend Day!

Just 2 months and 15 days ago, a simple jungle trail walk brought you into my life. I never imagined that one moment would become the beginning of something so beautiful.

Every time we meet becomes my favorite memory. Whether we're laughing, talking, or simply enjoying the little things together, every moment with you feels special.

Thank you for your loyalty, your caring heart, and the love you give me every single day. You make life brighter just by being in it.

And of course... Mr. Johnson & Miss Kathy will always remind me of the little moments that belong only to us. ❤️

Thank you for choosing me and for making me feel so loved.

This is just the beginning of many beautiful memories we'll create together.

Happy National Girlfriend Day, My Jaan.

❤️ Forever Yours ❤️`;
    const textEl = document.getElementById('typewriterText');
    const btnEl = document.getElementById('letterBtn');
    
    let i = 0;
    function type() {
      if (!textEl) return;
      if (i < letterText.length) {
        textEl.innerHTML += letterText.charAt(i) === '\n' ? '<br>' : letterText.charAt(i);
        i++;
        setTimeout(type, 45);
      } else if (btnEl) {
        btnEl.style.opacity = '1';
        btnEl.style.pointerEvents = 'all';
      }
    }
    setTimeout(type, 800); // Wait for screen transition
  }

  else if (n === 10) {
    const textEl = document.getElementById('loveMeterText');
    const msgEl = document.getElementById('loveMeterMessage');
    const btnEl = document.getElementById('loveMeterBtn');
    if (!textEl || !msgEl || !btnEl) return;
    
    const steps = [10, 25, 50, 75, 100, 500, 10000, 1000000, 100000000];
    let stepIdx = 0;
    
    function animateMeter() {
      if (!textEl) return;
      if (stepIdx < steps.length) {
        textEl.innerText = steps[stepIdx].toLocaleString() + '%';
        textEl.style.transform = `scale(${1 + stepIdx * 0.05})`;
        stepIdx++;
        
        let nextDelay = 400;
        if (stepIdx > 4) nextDelay = 200; // speed up after 100%
        if (stepIdx === steps.length) nextDelay = 800; // pause at end
        
        setTimeout(animateMeter, nextDelay);
      } else {
        if(msgEl) msgEl.style.opacity = '1';
        setTimeout(() => {
          if(btnEl) {
            btnEl.style.opacity = '1';
            btnEl.style.pointerEvents = 'all';
          }
        }, 1500);
      }
    }
    
    setTimeout(animateMeter, 800);
  }

  else if (n === 11) {
    const line1 = document.getElementById('calcLine1');
    const line2 = document.getElementById('calcLine2');
    const line3 = document.getElementById('calcLine3');
    const btnEl = document.getElementById('calcBtn');
    if (!line1 || !line2 || !line3 || !btnEl) return;

    const sequences = [
      { l1: 'Calculating...', l2: '', l3: '' },
      { l1: 'You ❤️', l2: '+ Me ❤️', l3: '= ❤️ Forever ❤️' },
      { l1: 'You + Me', l2: '', l3: '= Infinite Happiness ❤️' },
      { l1: 'Distance Between Us', l2: '', l3: '= 0 (Always in my heart ❤️)' }
    ];

    let seqIdx = 0;

    function runSequence() {
      if (seqIdx >= sequences.length) {
        if (btnEl) {
          btnEl.style.opacity = '1';
          btnEl.style.pointerEvents = 'all';
        }
        return;
      }

      if (line1) line1.classList.remove('show');
      if (line2) line2.classList.remove('show');
      if (line3) line3.classList.remove('show');

      setTimeout(() => {
        const seq = sequences[seqIdx];
        if (line1) line1.innerText = seq.l1;
        if (line2) line2.innerText = seq.l2;
        if (line3) line3.innerText = seq.l3;
        
        if (seq.l1 && line1) line1.classList.add('show');
        if (seq.l2 && line2) {
          setTimeout(() => line2.classList.add('show'), 600);
        }
        if (seq.l3 && line3) {
          setTimeout(() => line3.classList.add('show'), seq.l2 ? 1200 : 600);
        }
        
        const delay = seqIdx === 0 ? 1500 : (seq.l2 ? 3500 : 3000);
        seqIdx++;
        setTimeout(runSequence, delay);
      }, 500);
    }

    setTimeout(runSequence, 800);
  }

  else if (n === 12) {
    const textEl = document.getElementById('final-text');
    const contentEl = document.getElementById('final-content');
    if (!textEl || !contentEl) return;

    // Sequence of texts
    setTimeout(() => {
      textEl.style.opacity = '0';
      setTimeout(() => {
        textEl.innerText = "Thank you for being the most beautiful part of my life.";
        textEl.style.opacity = '1';
        
        setTimeout(() => {
          textEl.style.opacity = '0';
          setTimeout(() => {
            textEl.innerText = "I Love You ❤️";
            textEl.style.opacity = '1';
            
            setTimeout(() => {
              textEl.style.opacity = '0';
              setTimeout(() => {
                textEl.style.display = 'none';
                contentEl.style.display = 'flex';
                contentEl.style.animation = 'fadeInUp 1.5s forwards';
              }, 1000);
            }, 2500);
          }, 1000);
        }, 3500);
      }, 1000);
    }, 2500);
  }
}

// Confetti Engine
window.fireConfetti = () => {
  const colors = ['#ff7eb3', '#ff758c', '#ffffff', '#f6d365', '#ff4b72'];
  for (let i = 0; i < 100; i++) {
    const conf = document.createElement('div');
    conf.className = 'confetti';
    conf.style.left = Math.random() * 100 + 'vw';
    conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    conf.style.animationDelay = (Math.random() * 2) + 's';
    conf.style.animationDuration = (Math.random() * 2 + 2) + 's';
    
    // Add slightly randomized size
    const size = Math.random() * 8 + 6;
    conf.style.width = `${size}px`;
    conf.style.height = `${size * 2}px`;
    
    document.body.appendChild(conf);
    setTimeout(() => conf.remove(), 5000);
  }
};
