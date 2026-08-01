import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';

const colors = ['#ff7eb3', '#ff758c', '#ffffff', '#f6d365', '#ff4b72'];

// Confetti Component
const Confetti = () => {
  const [pieces, setPieces] = useState<any[]>([]);

  useEffect(() => {
    const newPieces = Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + 'vw',
      backgroundColor: colors[Math.floor(Math.random() * colors.length)],
      animationDelay: (Math.random() * 2) + 's',
      animationDuration: (Math.random() * 2 + 2) + 's',
      width: (Math.random() * 8 + 6) + 'px',
      height: ((Math.random() * 8 + 6) * 2) + 'px',
    }));
    setPieces(newPieces);

    const timer = setTimeout(() => {
      setPieces([]);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti"
          style={{
            left: p.left,
            backgroundColor: p.backgroundColor,
            animationDelay: p.animationDelay,
            animationDuration: p.animationDuration,
            width: p.width,
            height: p.height,
          }}
        />
      ))}
    </>
  );
};

// Particles Engine
const Particles = () => {
  const [hearts, setHearts] = useState<any[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => {
        const newHeart = {
          id: Date.now() + Math.random(),
          left: Math.random() * 100 + 'vw',
          animationDuration: (Math.random() * 5 + 5) + 's',
          fontSize: (Math.random() * 15 + 10) + 'px',
          opacity: Math.random() * 0.4 + 0.1,
        };
        // Keep only recent hearts to avoid memory leak
        return [...prev.slice(-30), newHeart];
      });
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="particles">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="heart-particle"
          style={{
            left: h.left,
            animationDuration: h.animationDuration,
            fontSize: h.fontSize,
            opacity: h.opacity,
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
};

export default function App() {
  const [screen, setScreen] = useState(1);
  const [showConfetti, setShowConfetti] = useState(false);
  const [darkOverlay, setDarkOverlay] = useState(0); // 0 to 1

  const nextScreen = () => setScreen(s => s + 1);
  const goToScreen = (n: number) => setScreen(n);

  useEffect(() => {
    if (screen === 7) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  return (
    <>
      <Particles />
      <div id="dark-overlay" style={{ backgroundColor: `rgba(0,0,0,${darkOverlay})` }} />
      {showConfetti && <Confetti />}
      
      <div id="app">
        <AnimatePresence mode="wait">
          {screen === 1 && (
            <motion.div
              key="1"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.8 }}
              className="glass-card"
            >
              <h1>Hey Beautiful ❤️</h1>
              <p>I've been planning a little surprise for you...</p>
              <button className="btn mt-4" onClick={nextScreen}>Start the Journey</button>
            </motion.div>
          )}

          {screen === 2 && (
            <motion.div
              key="2"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.8 }}
              className="glass-card"
            >
              <h2>Before we begin...</h2>
              <p>I need you to answer a few tiny questions.</p>
              <button className="btn mt-4" onClick={nextScreen}>I'm Ready</button>
            </motion.div>
          )}

          {screen === 3 && (
            <Screen3 key="3" nextScreen={nextScreen} />
          )}

          {screen === 4 && (
            <motion.div
              key="4"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.8 }}
              className="glass-card"
            >
              <h2>Do you know what's special about today?</h2>
              <div className="btn-group">
                <button className="btn" onClick={nextScreen}>❤️ Yes</button>
                <button className="btn" onClick={nextScreen}>🤔 No</button>
              </div>
            </motion.div>
          )}

          {screen === 5 && (
            <Screen5 key="5" nextScreen={nextScreen} />
          )}

          {screen === 6 && (
            <Screen6 key="6" nextScreen={nextScreen} setDarkOverlay={setDarkOverlay} />
          )}

          {screen === 7 && (
            <motion.div
              key="7"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.8 }}
              className="glass-card"
              style={{ width: 500 }}
            >
              <h1 className="reveal-title">❤️ HAPPY NATIONAL GIRLFRIEND DAY ❤️</h1>
              <button className="btn mt-6" onClick={nextScreen}>There's Something More...</button>
            </motion.div>
          )}

          {screen === 8 && (
            <Screen8 key="8" nextScreen={nextScreen} />
          )}

          {screen === 9 && (
            <Screen9 key="9" nextScreen={nextScreen} />
          )}

          {screen === 10 && (
            <Screen10 key="10" nextScreen={nextScreen} />
          )}

          {screen === 11 && (
            <Screen11 key="11" nextScreen={nextScreen} />
          )}

          {screen === 12 && (
            <Screen12 key="12" goToScreen={goToScreen} />
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

// Sub-components for complex screens

function Screen3({ nextScreen }: { nextScreen: () => void }) {
  const [date, setDate] = useState('');
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.98 }}
      transition={{ duration: 0.8 }}
      className="glass-card"
    >
      <h2>Can you choose today's date?</h2>
      <input 
        type="date" 
        className="date-input" 
        value={date}
        onChange={e => setDate(e.target.value)}
      />
      <button 
        className="btn mt-6" 
        style={{ opacity: date ? 1 : 0.5, pointerEvents: date ? 'all' : 'none' }} 
        onClick={nextScreen}
      >
        Continue
      </button>
    </motion.div>
  );
}

function Screen5({ nextScreen }: { nextScreen: () => void }) {
  const [textIdx, setTextIdx] = useState(0);
  const texts = [
    "Looking for today's special event...",
    "Almost there...",
    "Preparing your surprise..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIdx(prev => {
        if (prev < texts.length - 1) return prev + 1;
        return prev;
      });
    }, 1600); // 1200 + 400 fade time

    const timeout = setTimeout(() => {
      clearInterval(interval);
      nextScreen();
    }, 4800);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.98 }}
      transition={{ duration: 0.8 }}
      className="glass-card"
    >
      <AnimatePresence mode="wait">
        <motion.h2 
          key={textIdx}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="loading-text"
        >
          {texts[textIdx]}
        </motion.h2>
      </AnimatePresence>
      <div className="loader">
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
      </div>
    </motion.div>
  );
}

function Screen6({ nextScreen, setDarkOverlay }: { nextScreen: () => void, setDarkOverlay: (v: number) => void }) {
  const [count, setCount] = useState(3);
  const [animateKey, setAnimateKey] = useState(0);

  useEffect(() => {
    const intv = setInterval(() => {
      setCount(c => {
        if (c > 1) {
          setAnimateKey(k => k + 1);
          setDarkOverlay(0.25 * (4 - (c - 1)));
          return c - 1;
        } else {
          clearInterval(intv);
          setDarkOverlay(0);
          nextScreen();
          return 0;
        }
      });
    }, 1000);
    return () => {
      clearInterval(intv);
      setDarkOverlay(0);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="screen active" // Override default styles for countdown
      style={{ pointerEvents: 'none' }} // Let overlay handle clicks if needed
    >
      <h1 
        key={animateKey}
        className="zoom-num zoom-anim"
      >
        {count}
      </h1>
    </motion.div>
  );
}

function Screen8({ nextScreen }: { nextScreen: () => void }) {
  const [text, setText] = useState('');
  const [showBtn, setShowBtn] = useState(false);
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

  useEffect(() => {
    let i = 0;
    let timer: any;
    
    // Initial delay for screen transition
    const initTimer = setTimeout(() => {
      const type = () => {
        if (i < letterText.length) {
          setText(prev => prev + letterText.charAt(i));
          i++;
          timer = setTimeout(type, 45);
        } else {
          setShowBtn(true);
        }
      };
      type();
    }, 800);

    return () => {
      clearTimeout(initTimer);
      clearTimeout(timer);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.98 }}
      transition={{ duration: 0.8 }}
      className="glass-card letter-card"
    >
      <div className="letter-scroll-area">
        <p className="letter-text">{text}</p>
      </div>
      <div className="text-center" style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.3)' }}>
        <button 
          className="btn" 
          style={{ opacity: showBtn ? 1 : 0, pointerEvents: showBtn ? 'all' : 'none', transition: 'opacity 0.5s' }} 
          onClick={nextScreen}
        >
          Continue
        </button>
      </div>
    </motion.div>
  );
}

function Screen9({ nextScreen }: { nextScreen: () => void }) {
  const [showPopup, setShowPopup] = useState(false);
  const [showReveal, setShowReveal] = useState(false);
  const [showBtn, setShowBtn] = useState(false);

  const handleSecretClick = () => {
    setShowPopup(true);
    setTimeout(() => {
      setShowReveal(true);
      setTimeout(() => {
        setShowBtn(true);
      }, 1000);
    }, 1000);
  };

  return (
    <>
      <AnimatePresence>
        {!showPopup && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, display: 'none' }}
            transition={{ duration: 0.3 }}
            className="glass-card"
          >
            <h2 style={{ marginBottom: '2rem' }}>Wait for it...</h2>
            <button className="secret-link" onClick={handleSecretClick}>Don't Click Here 😏</button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.5 }}
            className="glass-card"
            style={{ position: 'absolute' }}
          >
            <h2 style={{ fontSize: '1.5rem' }}>😂 I knew you would click!</h2>
            <p style={{ opacity: showReveal ? 1 : 0, transition: 'opacity 1s ease', marginTop: '1rem' }}>
              ❤️ That's one of the reasons I love you...<br/>You're always curious.
            </p>
            <button 
              className="btn mt-4" 
              style={{ opacity: showBtn ? 1 : 0, pointerEvents: showBtn ? 'all' : 'none', transition: 'opacity 0.5s ease' }} 
              onClick={nextScreen}
            >
              Next Surprise
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Screen10({ nextScreen }: { nextScreen: () => void }) {
  const [val, setVal] = useState('0%');
  const [scale, setScale] = useState(1);
  const [showMsg, setShowMsg] = useState(false);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const steps = [10, 25, 50, 75, 100, 500, 10000, 1000000, 100000000];
    let stepIdx = 0;
    let timer: any;

    const initTimer = setTimeout(() => {
      const animateMeter = () => {
        if (stepIdx < steps.length) {
          setVal(steps[stepIdx].toLocaleString() + '%');
          setScale(1 + stepIdx * 0.05);
          stepIdx++;
          
          let nextDelay = 400;
          if (stepIdx > 4) nextDelay = 200;
          if (stepIdx === steps.length) nextDelay = 800;
          
          timer = setTimeout(animateMeter, nextDelay);
        } else {
          setShowMsg(true);
          setTimeout(() => setShowBtn(true), 1500);
        }
      };
      animateMeter();
    }, 800);

    return () => {
      clearTimeout(initTimer);
      clearTimeout(timer);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.98 }}
      transition={{ duration: 0.8 }}
      className="glass-card"
    >
      <h1 className="reveal-title" style={{ fontSize: '2rem' }}>❤️ Love Meter</h1>
      <div style={{ fontSize: '3.5rem', fontWeight: 'bold', color: '#ff5277', margin: '1.5rem 0', fontFamily: "'Montserrat', sans-serif", transition: 'transform 0.2s', transform: `scale(${scale})` }}>
        {val}
      </div>
      <div style={{ opacity: showMsg ? 1 : 0, transition: 'opacity 1s ease', fontSize: '1.2rem', color: '#c2185b', marginBottom: '1.5rem', fontWeight: 500 }}>
        Error...<br/>Too much love detected. ❤️
      </div>
      <button 
        className="btn" 
        style={{ opacity: showBtn ? 1 : 0, pointerEvents: showBtn ? 'all' : 'none', transition: 'opacity 0.5s ease' }} 
        onClick={nextScreen}
      >
        Calculate Again
      </button>
    </motion.div>
  );
}

function Screen11({ nextScreen }: { nextScreen: () => void }) {
  const [l1, setL1] = useState('');
  const [l2, setL2] = useState('');
  const [l3, setL3] = useState('');
  const [showL1, setShowL1] = useState(false);
  const [showL2, setShowL2] = useState(false);
  const [showL3, setShowL3] = useState(false);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const sequences = [
      { l1: 'Calculating...', l2: '', l3: '' },
      { l1: 'You ❤️', l2: '+ Me ❤️', l3: '= ❤️ Forever ❤️' },
      { l1: 'You + Me', l2: '', l3: '= Infinite Happiness ❤️' },
      { l1: 'Distance Between Us', l2: '', l3: '= 0 (Always in my heart ❤️)' }
    ];

    let seqIdx = 0;
    let timer: any;

    const initTimer = setTimeout(() => {
      const runSequence = () => {
        if (seqIdx >= sequences.length) {
          setShowBtn(true);
          return;
        }

        setShowL1(false);
        setShowL2(false);
        setShowL3(false);

        timer = setTimeout(() => {
          const seq = sequences[seqIdx];
          setL1(seq.l1);
          setL2(seq.l2);
          setL3(seq.l3);
          
          if (seq.l1) setShowL1(true);
          if (seq.l2) {
            setTimeout(() => setShowL2(true), 600);
          }
          if (seq.l3) {
            setTimeout(() => setShowL3(true), seq.l2 ? 1200 : 600);
          }
          
          const delay = seqIdx === 0 ? 1500 : (seq.l2 ? 3500 : 3000);
          seqIdx++;
          timer = setTimeout(runSequence, delay);
        }, 500);
      };
      runSequence();
    }, 800);

    return () => {
      clearTimeout(initTimer);
      clearTimeout(timer);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.98 }}
      transition={{ duration: 0.8 }}
      className="glass-card"
      style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
    >
      <h1 className="reveal-title" style={{ fontSize: '2rem', marginBottom: 0 }}>Love Calculator</h1>
      <div style={{ fontSize: '1.2rem', color: '#ad1457', minHeight: '140px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', margin: '1.5rem 0' }}>
        <span className={`calc-text ${showL1 ? 'show' : ''}`} style={{ marginBottom: '0.5rem' }}>{l1}</span>
        <span className={`calc-text ${showL2 ? 'show' : ''}`} style={{ marginBottom: '0.5rem' }}>{l2}</span>
        <span className={`calc-text ${showL3 ? 'show' : ''}`} style={{ fontWeight: 600, fontSize: '1.5rem', color: '#d81b60', marginTop: '0.5rem' }}>{l3}</span>
      </div>
      <div className="text-center">
        <button 
          className="btn" 
          style={{ opacity: showBtn ? 1 : 0, pointerEvents: showBtn ? 'all' : 'none', transition: 'opacity 0.5s ease' }} 
          onClick={nextScreen}
        >
          One Final Surprise
        </button>
      </div>
    </motion.div>
  );
}

function Screen12({ goToScreen }: { goToScreen: (n: number) => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let timer1: any, timer2: any, timer3: any, timer4: any, timer5: any, timer6: any, timer7: any;

    const initTimer = setTimeout(() => {
      // "Thank you for being the most beautiful part of my life."
      setStep(1);
      
      timer1 = setTimeout(() => {
        setStep(0); // fade out
        timer2 = setTimeout(() => {
          setStep(2); // "I Love You ❤️"
          
          timer3 = setTimeout(() => {
            setStep(0); // fade out
            timer4 = setTimeout(() => {
              setStep(3); // Final content
            }, 1000);
          }, 2500);
        }, 1000);
      }, 3500);
    }, 2500);

    return () => {
      clearTimeout(initTimer);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
      clearTimeout(timer6);
      clearTimeout(timer7);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <AnimatePresence>
        {step === 0 && (
          <motion.h2 
            key="s0"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fade-text"
          >
            One Last Thing...
          </motion.h2>
        )}
        
        {step === 1 && (
          <motion.h2 
            key="s1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fade-text"
          >
            Thank you for being the most beautiful part of my life.
          </motion.h2>
        )}

        {step === 2 && (
          <motion.h2 
            key="s2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fade-text"
          >
            I Love You ❤️
          </motion.h2>
        )}
      </AnimatePresence>

      {step === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'fadeInUp 1.5s forwards' }}>
          <div className="glowing-heart">❤️</div>
          <h1 className="reveal-title mt-2 text-center" style={{ fontSize: '2rem' }}>Happy National<br/>Girlfriend Day</h1>
          <button className="btn mt-6" onClick={() => goToScreen(1)}>Replay Surprise</button>
        </div>
      )}
    </motion.div>
  );
}
