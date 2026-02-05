import React from "react";
import Navbar from "../components/Navbar";

const Campaign = () => {
  return (
    <div className="campaign-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="campaign-section campaign-hero">
        <div className="section-content">
          <h1 className="campaign-title">CAMPAIGN</h1>
          <div className="logo-badge">LOGO</div>
          <img 
            src="assets/images/rectangle_74.jpg" 
            alt="Campaign Main" 
            className="main-poster"
          />
        </div>
      </section>

      {/* Color Palette / Info Section */}
      <section className="campaign-section campaign-info">
        <div className="section-content">
          <div className="color-grid">
            <div className="color-item">
              <div className="color-square split-bw"></div>
              <span>Black – White</span>
            </div>
            <div className="color-item">
              <div className="color-square" style={{background: "#2a120c"}}></div>
              <span>Brown – #2a120c</span>
            </div>
            <div className="color-item">
              <div className="color-square" style={{background: "#e7c4a5"}}></div>
              <span>Skin Tone – #e7c4a5</span>
            </div>
            <div className="color-item">
              <div className="color-square" style={{background: "#f2872f"}}></div>
              <span>Orange (Flame) – #f2872f</span>
            </div>
            <div className="color-item">
              <div className="color-square" style={{background: "#a1886e"}}></div>
              <span>Warm beige– #a1886e</span>
            </div>
            <div className="color-item">
              <div className="color-square" style={{background: "#6a6940"}}></div>
              <span>Olive Green – #6a6940</span>
            </div>
          </div>
          
          <div className="info-box">
            <p className="description-text">
              In this logo, some of these six colors are used with their tints and shades to add depth and variation.
              The brown and warm beige are the main colors of our campaign, used consistently throughout the design.
            </p>
          </div>
        </div>
      </section>

      {/* Characters Section */}
      <section className="campaign-section characters-section">
        <div className="section-content">
          <h2 className="section-title">OUR CHARACTERS</h2>
          <div className="characters-outer-box">
             <div className="character-column">
               <div className="char-frame">
                 <img src="assets/images/c1.png" style={{borderRadius: "80px", width: "100%", height: "100%"}} alt="Character 1" className="char-img" />
               </div>
             </div>
             
             <div className="character-text-column">
                <p className="char-desc">
                  Our two friendly characters guide visitors through Sanghao Cave,
                  making history simple, fun, and engaging.
                </p>
             </div>

             <div className="character-column">
               <div className="char-frame">
                 <img src="assets/images/c2.png" style={{borderRadius: "80px", width: "100%", height: "100%"}} alt="Character 2" className="char-img" />
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Full Campaign / Items Section */}
      <section className="campaign-section items-section">
        <div className="section-content">
          <h2 className="section-title">FULL CAMPAIGN</h2>
          
          <div className="items-grid">
            <div className="item-card">
              <img src="assets/images/rectangle_81.png" alt="Visiting Card" />
              <span>VISITING CARD</span>
            </div>
            <div className="item-card">
              <img src="assets/images/rectangle_82.png" alt="Employee Card" />
              <span>EMPLOYE CARD</span>
            </div>
            <div className="item-card">
              <img src="assets/images/rectangle_83.png" alt="Thank You Card" />
              <span>THANK YOU CARD</span>
            </div>
          </div>

          <div className="items-grid-large">
             <div className="item-card large">
                <img src="assets/images/rectangle_86.jpg" alt="Table Calender" />
                <span>TABLE CALENDER</span>
             </div>
             <div className="item-card large">
                <img src="assets/images/rectangle_85.jpg" alt="Wall Calender" />
                <span>WALL CALENDER</span>
             </div>
          </div>
          
          <div className="items-grid">
            <div className="item-card">
              <img src="assets/images/rectangle_87.png" alt="Tissue Box" />
              <span>TISSUE BOX</span>
            </div>
            <div className="item-card">
              <img src="assets/images/rectangle_89.png" alt="Cups" />
              <span>CUPS</span>
            </div>
            <div className="item-card">
              <img src="assets/images/rectangle_88.png" alt="Note Pads" />
              <span>NOTE PADS</span>
            </div>
          </div>
          <div className="items-grid">
             <div className="item-card">
                <img src="assets/images/rectangle_91.png" alt="Table Calender" />
                <span>KEY CHAIN</span>
             </div>
             <div className="item-card">
                <img src="assets/images/plaque.jpg" alt="BallPoints" />
                <span>PLAQUE</span>
             </div>
             <div className="item-card">
                <img src="assets/images/rectangle_90.png" alt="BallPoints" />
                <span>BALLPOINTS</span>
             </div>
          </div>

          <div className="items-grid">
            <div className="item-card">
              <img src="assets/images/rectangle_92.png" alt="Key Chain" />
              <span>KEEP NOTES BOX</span>
            </div>
            <div className="item-card">
              <img src="assets/images/rectangle_94.png" alt="Ballpoints" />
              <span>TWO STANDS</span>
            </div>
            <div className="item-card">
              <img src="assets/images/rectangle_93.png" alt="Notes Box" />
              <span>GODDIE BAGS</span>
            </div>
          </div>

          <div className="items-grid">
            <div className="item-card full-width">
              <img src="assets/images/rectangle_95.jpg" alt="Brochures" />
              <span>BROCHURES</span>
            </div>
          </div>
        </div>
      </section>

      <style>
        {`
          .campaign-page {
            background: #160501;
            color: white;
            min-height: 100vh;
            font-family: 'Franklin Gothic Book', sans-serif;
            overflow-x: hidden;
          }

          @font-face {
            font-family: 'Cave-Stone';
            src: url('/fonts/Cave-Stone.ttf') format('truetype');
          }

          @font-face {
            font-family: 'Mildstones';
            src: url('/fonts/Mildstones.ttf') format('truetype');
          }

          .campaign-section {
            width: 100%;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 100px 20px 40px;
            box-sizing: border-box;
            background: linear-gradient(180deg, #160501 0%, #391d17 50%, #896336 100%);
          }

          .campaign-hero {
             background: linear-gradient(180deg, #160501 0%, #391d17 44%, #896336 100%);
          }

          .campaign-info {
             min-height: auto;
             padding: 40px 20px;
          }

          .items-section {
             min-height: auto;
             background: linear-gradient(180deg, #160501 0%, #391d17 78%, #896336 100%);
          }

          .section-content {
            width: 100%;
            max-width: 1280px;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
          }

          .campaign-title {
            font-family: 'Cave-Stone', sans-serif;
            font-size: 80px;
            margin-bottom: 20px;
            text-shadow: 0 4px 10px rgba(0,0,0,0.5);
          }

          .logo-badge {
            font-family: 'Mildstones', sans-serif;
            font-size: 34px;
            color: #fbc680;
            margin-bottom: 40px;
          }

          .main-poster {
            width: 100%;
            max-width: 1200px;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.4);
          }

          .info-box {
            background: rgba(43, 19, 12, 0.4);
            padding: 30px 60px;
            border-radius: 0 40px 0 40px;
            border: 1.5px solid #f3be94;
            max-width: 1000px;
            backdrop-filter: blur(5px);
            margin-top: 60px;
          }

          .color-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 40px 60px;
            width: 100%;
            max-width: 1100px;
          }

          @media (max-width: 900px) {
            .color-grid {
              grid-template-columns: repeat(2, 1fr);
              gap: 30px;
            }
          }

          @media (max-width: 500px) {
            .color-grid {
              grid-template-columns: 1fr;
              gap: 20px;
            }
          }

          .color-item {
            display: flex;
            align-items: center;
            gap: 20px;
            font-size: 24px;
            white-space: nowrap;
          }

          .color-square {
            width: 60px;
            height: 60px;
            flex-shrink: 0;
            box-shadow: 0 4px 8px rgba(0,0,0,0.3);
          }

          .split-bw {
            background: linear-gradient(to right, #000 50%, #fff 50%);
          }

          .description-text {
            font-size: 21px;
            line-height: 1.3;
            color: #f6f4f2;
            margin: 0;
          }

          .characters-section {
             background: linear-gradient(180deg, #896336 0%, #391d17 100%);
             min-height: auto;
             padding: 60px 20px;
          }

          .characters-outer-box {
            background: #896336;
            border-radius: 40px;
            padding: 80px 40px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 40px;
            width: 100%;
            max-width: 1200px;
            backdrop-filter: blur(5px);
          }

          @media (max-width: 1100px) {
            .characters-outer-box {
              flex-direction: column;
              padding: 60px 20px;
            }
          }

          .character-column {
            flex: 1;
            display: flex;
            justify-content: center;
          }

          .character-text-column {
            flex: 1.2;
            text-align: center;
          }

          .char-frame {
            background: #eee;
            background-image: radial-gradient(circle at center, #fff 0%, #ddd 100%);
            border: 8px solid rgba(255,255,255,0.8);
            border-radius: 40px;
            padding: 20px;
            box-shadow: 20px 20px 60px rgba(0,0,0,0.6), -5px -5px 15px rgba(255,255,255,0.05);
            width: 320px;
            height: 420px;
            max-width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.3s ease;
          }

          @media (max-width: 480px) {
            .char-frame {
              width: 280px;
              height: 380px;
              padding: 15px;
              border-width: 6px;
            }
          }

          .char-frame:hover {
            transform: translateY(-10px) rotate(1deg);
          }

          .char-img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
            filter: drop-shadow(0 10px 20px rgba(0,0,0,0.3));
          }

          .char-desc {
            font-size: 32px;
            line-height: 1.3;
            color: #271410;
            font-weight: 500;
            padding: 0 20px;
            text-shadow: 0 1px 1px rgba(255,255,255,0.1);
          }

          .items-grid, .items-grid-large {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 40px;
            width: 100%;
            margin-bottom: 60px;
          }

          .items-grid-large {
             grid-template-columns: 1fr 1fr;
          }

          .item-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 15px;
            transition: transform 0.3s ease;
          }

          .item-card:hover {
            transform: translateY(-10px);
          }

          .item-card img {
            width: 100%;
            border-radius: 15px;
            box-shadow: 0 10px 20px rgba(0,0,0,0.3);
          }

          .item-card span {
            font-family: 'Franklin Gothic Heavy', sans-serif;
            font-size: 22px;
            letter-spacing: 1px;
          }

          .full-width {
            grid-column: 1 / -1;
          }

          @media (max-width: 768px) {
            .campaign-title { font-size: 50px; }
            .logo-badge { font-size: 24px; }
            .items-grid-large { grid-template-columns: 1fr; }
            .char-desc { font-size: 24px; padding: 0; }
            .color-item { font-size: 18px; }
            .info-box { padding: 20px; margin-top: 30px; }
            .description-text { font-size: 18px; }
          }

          @media (max-width: 480px) {
            .campaign-title { font-size: 40px; }
            .logo-badge { font-size: 20px; }
            .section-title { font-size: 30px; }
            .campaign-section { padding: 60px 15px 30px; }
          }
        `}
      </style>
    </div>
  );
};

export default Campaign;
