import { useState } from "react";

const NUQTALAR = { 1:[4], 2:[0,8], 3:[0,4,8], 4:[0,2,6,8], 5:[0,2,4,6,8], 6:[0,2,3,5,6,8] };
const BURCHAK  = { 1:[0,0], 2:[0,-90], 3:[-90,0], 4:[90,0], 5:[0,90], 6:[0,180] };

function Yuz({ son }) {
  return (
    <div className={"yuz yuz-" + son}>
      {[0,1,2,3,4,5,6,7,8].map((i) => (
        <span key={i} className={NUQTALAR[son].includes(i) ? "nuqta" : ""} />
      ))}
    </div>
  );
}

function App() {
  const [zar, setZar] = useState(1);
  const [tashlash, setTashlash] = useState(0);
  const [aylanmoqda, setAylanmoqda] = useState(false);
  const [ballar, setBallar] = useState([0, 0]);
  const [navbat, setNavbat] = useState(0);

  const golib = ballar.findIndex((b) => b >= 50);
  const [bx, by] = BURCHAK[zar];
  const x = bx + tashlash * 720;   // har safar 2 marta to'liq aylanish
  const y = by + tashlash * 720;

  function tashla() {
    setZar(Math.floor(Math.random() * 6) + 1);
    setTashlash(tashlash + 1);
    setAylanmoqda(true);
  }

  function tugadi() {               // kub to'xtagach
    const yangi = [...ballar];
    yangi[navbat] = yangi[navbat] + zar;
    setBallar(yangi);
    setNavbat(navbat === 0 ? 1 : 0);
    setAylanmoqda(false);
  }
  const sinf = tashlash === 0 ? "" : " ot";   // birinchi marta hali otilmagan

  return (
    <div className="oyin">
      <div className="ballar">
        <div className={navbat === 0 ? "karta faol" : "karta"}>1-o'yinchi <b>{ballar[0]}</b></div>
        <div className={navbat === 1 ? "karta faol" : "karta"}>2-o'yinchi <b>{ballar[1]}</b></div>
      </div>

      <div className="sahna">
        <div className="kub" style={{ transform: `rotateX(${x}deg) rotateY(${y}deg)` }}
             onTransitionEnd={tugadi}>
          {[1,2,3,4,5,6].map((n) => <Yuz key={n} son={n} />)}
        </div>
      </div>
      

<div className="stol">
  <div key={tashlash} className={"uchuvchi" + sinf}>
    <div className="sahna">
      <div className={"kub" + sinf}
           style={{ "--x": bx + 1080 + "deg", "--y": by + 1080 + "deg" }}
           onAnimationEnd={tugadi}>
        {[1,2,3,4,5,6].map((n) => <Yuz key={n} son={n} />)}
      </div>
    </div>
  </div>
  <div key={"s" + tashlash} className={"soya" + sinf} />
</div>

      {golib === -1
        ? <button onClick={tashla} disabled={aylanmoqda}>Zar tashlash</button>
        : <h2>{golib + 1}-o'yinchi yutdi! 🎉</h2>}
    </div>
  );
}
export default App;