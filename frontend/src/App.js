import { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const BirthdayPage = () => {
  const [floatingElements, setFloatingElements] = useState([]);

  useEffect(() => {
    // Create floating hearts
    const heartInterval = setInterval(() => {
      const id = Date.now() + Math.random();
      const heart = {
        id,
        type: 'heart',
        left: Math.random() * 100,
        duration: Math.random() * 3 + 4,
        delay: Math.random() * 2
      };
      
      setFloatingElements(prev => [...prev, heart]);
      
      setTimeout(() => {
        setFloatingElements(prev => prev.filter(el => el.id !== id));
      }, 7000);
    }, 500);

    // Create sparkles
    const sparkleInterval = setInterval(() => {
      const id = Date.now() + Math.random();
      const sparkle = {
        id,
        type: 'sparkle',
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 2
      };
      
      setFloatingElements(prev => [...prev, sparkle]);
      
      setTimeout(() => {
        setFloatingElements(prev => prev.filter(el => el.id !== id));
      }, 3000);
    }, 300);

    // Create music notes
    const noteInterval = setInterval(() => {
      const id = Date.now() + Math.random();
      const notes = ['🎵', '🎶', '🎼', '💿'];
      const note = {
        id,
        type: 'note',
        symbol: notes[Math.floor(Math.random() * notes.length)],
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: Math.random() * 2 + 3
      };
      
      setFloatingElements(prev => [...prev, note]);
      
      setTimeout(() => {
        setFloatingElements(prev => prev.filter(el => el.id !== id));
      }, 5000);
    }, 800);

    // Initial hearts
    for(let i = 0; i < 5; i++) {
      setTimeout(() => {
        const id = Date.now() + Math.random();
        const heart = {
          id,
          type: 'heart',
          left: Math.random() * 100,
          duration: Math.random() * 3 + 4,
          delay: Math.random() * 2
        };
        setFloatingElements(prev => [...prev, heart]);
        
        setTimeout(() => {
          setFloatingElements(prev => prev.filter(el => el.id !== id));
        }, 7000);
      }, i * 200);
    }

    return () => {
      clearInterval(heartInterval);
      clearInterval(sparkleInterval);
      clearInterval(noteInterval);
    };
  }, []);

  const showLove = () => {
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const id = Date.now() + Math.random();
        const explosionHeart = {
          id,
          type: 'explosion',
          left: Math.random() * 80 + 10,
          top: Math.random() * 80 + 10,
          size: Math.random() * 30 + 20
        };
        
        setFloatingElements(prev => [...prev, explosionHeart]);
        
        setTimeout(() => {
          setFloatingElements(prev => prev.filter(el => el.id !== id));
        }, 2000);
      }, i * 100);
    }
  };

  return (
    <div className="birthday-container">
      {/* Floating elements */}
      {floatingElements.map(el => {
        if (el.type === 'heart') {
          return (
            <div
              key={el.id}
              className="heart"
              style={{
                left: `${el.left}vw`,
                animationDuration: `${el.duration}s`,
                animationDelay: `${el.delay}s`
              }}
            >
              ❤
            </div>
          );
        } else if (el.type === 'sparkle') {
          return (
            <div
              key={el.id}
              className="sparkle"
              style={{
                left: `${el.left}vw`,
                top: `${el.top}vh`,
                animationDelay: `${el.delay}s`
              }}
            />
          );
        } else if (el.type === 'note') {
          return (
            <div
              key={el.id}
              className="note"
              style={{
                left: `${el.left}vw`,
                top: `${el.top}vh`,
                animationDuration: `${el.duration}s`
              }}
            >
              {el.symbol}
            </div>
          );
        } else if (el.type === 'explosion') {
          return (
            <div
              key={el.id}
              style={{
                position: 'fixed',
                left: `${el.left}%`,
                top: `${el.top}%`,
                fontSize: `${el.size}px`,
                animation: 'floatHeart 2s ease-out forwards',
                zIndex: 100
              }}
            >
              ❤️
            </div>
          );
        }
        return null;
      })}

      <div className="container">
        <div className="photo-frame">
          <div className="photo-frame-inner">💕</div>
        </div>

        <div className="cake">
          <div className="cake-top"></div>
          <div className="cake-body"></div>
          <div className="candle" style={{ left: '30px', top: '-5px' }}></div>
          <div className="candle" style={{ left: '70px', top: '-5px' }}></div>
          <div className="candle" style={{ left: '110px', top: '-5px' }}></div>
          <div className="candle" style={{ left: '150px', top: '-5px' }}></div>
        </div>

        <h1>Happy Birthday! 🎂</h1>

        <div className="message-box">
          <p>
            <span className="name">Dear Girtikah,</span>
            <br /><br />
            Hi baby! This is your lover Farish here. 💕
            <br /><br />
            I want to say sorry if I ever hurt your feelings or made you feel bad. 
            I'm really sorry for any pain I caused you. 🥺
            <br /><br />
            <span className="highlight">Happy Birthday baby! 🎉</span>
            <br />
            Today you turn 19 years old! 🎂
            <br /><br />
            I hope this year brings us so much happiness together. 
            I hope everything goes smoothly and beautifully for us.
            <br /><br />
            May your blessings keep flowing, may your luck never stop, 
            and may all your dreams come true! 🙏
            <br /><br />
            <span className="highlight">I love you so much, baby! ❤️</span>
          </p>
        </div>

        <button className="love-btn" onClick={showLove}>
          Click for More Love 💖
        </button>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BirthdayPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
