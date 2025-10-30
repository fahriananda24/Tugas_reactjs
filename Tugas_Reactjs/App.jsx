// function App(){
//     // const users = ['fahri','andrew','fadli','rashad','fadel','yoga']
//     const Product ={
//         {id:1,name: 'laptop',price : '15000000'}
//     }
//     return(
//         // <div className="">
//         // <h1 className="">Belajar looping</h1>
//         // <h3>Daftar nama siswa rpl</h3>

//         // <ul>
//         //     {users.map((user,index)=> (
//         //        < li key ={index}>{user}</li>
//         //     ))}
//         // </ul>
//         // </div>

//     )
// }
// export default App
import { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css"; 

import sun from "./assets/img/sun.png";
import zilong from "./assets/img/zilong.png";
import balmond from "./assets/img/balmond.png";
import claude from "./assets/img/claude.png";
import miya from "./assets/img/miya.png";
import saber from "./assets/img/saber.png";

function App() {
  const images = [
    { id: 1, src: sun, nama: "Sun" },
    { id: 2, src: zilong, nama: "Zilong" },
    { id: 3, src: balmond, nama: "Balmond" },
    { id: 4, src: claude, nama: "Claude" },
    { id: 5, src: miya, nama: "Miya" },
    { id: 6, src: saber, nama: "Saber" },
  ];

  const [showMessage, setShowMessage] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [selectedHero, setSelectedHero] = useState("");
  const messageRef = useRef(null);

  const handleButtonClick = (heroName) => {
    setSelectedHero(heroName);
    setShowMessage(true);
    setCountdown(5);

    setTimeout(() => {
      messageRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  useEffect(() => {
    if (!showMessage) return;
    if (countdown === 0) {
      setShowMessage(false);
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown, showMessage]);

  const radius = 25;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (countdown / 5) * circumference;

  return (
    <div
      className="container-fluid min-vh-100 d-flex flex-column align-items-center"
      style={{ backgroundColor: "#121212", paddingTop: "30px" }}
    >
      <h1
        className="text-center py-3 px-4 rounded"
        style={{
          color: "white",
          backgroundColor: "#1f1f1f",
          boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
          borderRadius: "25px",
        }}
      >
        Vote Hero MLBB
      </h1>
      <div className="hero-grid">
        {images.map((img) => (
          <div
            key={img.id}
            className="hero-card"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.8)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.5)";
            }}
          >
            <img src={img.src} alt={img.nama} className="hero-img" />
            <div className="hero-info">
              <h5 className="hero-name">{img.nama}</h5>
              <button
                className="btn btn-primary"
                onClick={() => handleButtonClick(img.nama)}
              >
                Vote
              </button>
            </div>
          </div>
        ))}
      </div>

      {showMessage && (
        <div
          ref={messageRef}
          className="text-center mt-4 d-flex flex-column align-items-center justify-content-center"
          style={{ minHeight: "150px" }}
        >
          <svg width="60" height="60">
            <circle
              cx="30"
              cy="30"
              r={radius}
              stroke="#007bff"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <h5 className="mt-3 text-white">
            Terimakasih, vote untuk <b>{selectedHero}</b> sudah terkirim{" "}
            {countdown}s
          </h5>
        </div>
      )}
    </div>
  );
}

export default App;
