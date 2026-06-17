import { useState } from "react";
import { useEffect } from "react";

import "./App.css";
import Photo1 from "./assets/Photo1.jpeg";
import Photo2 from "./assets/Photo2.jpeg";
import Photo3 from "./assets/Photo3.jpeg";
import Photo4 from "./assets/Photo4.jpeg";
import Photo5 from "./assets/Photo5.jpeg";
import Photo6 from "./assets/Photo6.jpeg";
import Photo7 from "./assets/Photo7.jpeg";
import Photo8 from "./assets/Photo8.jpeg";
import Photo9 from "./assets/Photo9.jpeg";
import Photo10 from "./assets/Photo10.jpeg";
import Photo11 from "./assets/Photo11.jpeg";
import Photo12 from "./assets/Photo12.jpeg";

import musica from "./assets/musica.mp3";

function App() {
  const [perdoado, setPerdoado] = useState(false);

  const [position, setPosition] = useState({
    top: 0,
    left: 0,
  });

  const [moved, setMoved] = useState(false);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          left: Math.random() * window.innerWidth,
          duration: 4 + Math.random() * 4,
          size: 20 + Math.random() * 30,
        },
      ]);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  const fugir = () => {
    setMoved(true);

    setPosition({
      left: Math.random() * (window.innerWidth - 120),
      top: Math.random() * (window.innerHeight - 60),
    });
  };

  const aceitou = () => {
    setPerdoado(true);
  };

  if (perdoado) {
    return (
      <>
        <audio autoPlay loop>
          <source src={musica} type="audio/mpeg" />
        </audio>

        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="heart"
            style={{
              left: heart.left,
              fontSize: heart.size,
              animationDuration: `${heart.duration}s`,
            }}
          >
            ❤️
          </div>
        ))}

        <div className="success">
          <h1>💙 Obrigado por me perdoares 💜</h1>
          <h4>(de livre vontade)</h4>

          <p>
            És a pessoa mais importante da minha vida. Prometo continuar a
            melhorar todos os dias. Amo-te muito. 🥰🤗
          </p>

          <div className="gallery">
            <img src={Photo1} alt="" />
            <img src={Photo2} alt="" />
            <img src={Photo3} alt="" />
            <img src={Photo4} alt="" />
            <img src={Photo5} alt="" />
            <img src={Photo6} alt="" />
            <img src={Photo7} alt="" />
            <img src={Photo8} alt="" />
            <img src={Photo9} alt="" />
            <img src={Photo10} alt="" />
            <img src={Photo11} alt="" />
            <img src={Photo12} alt="" />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="heart"
          style={{
            left: heart.left,
            fontSize: heart.size,
            animationDuration: `${heart.duration}s`,
          }}
        >
          ❤️
        </div>
      ))}

      <div className="container">
        <h1>Desculpa ter sido um totó</h1>

        <h2>Perdoas-me? 🥺</h2>

        <div className="buttons">
          <button className="sim" onClick={aceitou}>
            Sim ❤️
          </button>

          <button
            className="nao"
            onMouseEnter={fugir}
            style={
              moved
                ? {
                    position: "fixed",
                    left: `${position.left}px`,
                    top: `${position.top}px`,
                  }
                : {}
            }
          >
            Não 😈
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
