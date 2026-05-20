import './Section_2.css'
import image1 from '../../assets/3 блок/alpha.png'
import image2 from '../../assets/3 блок/putin.png'
import image3 from '../../assets/3 блок/google.png'

export default function Section_2() {
     const gridItems = [
    { src: image1, title: 'АЛЬФА БАНК' },
    { src: image2, title: 'КОМАНДА ПРЕЗИДЕНТА'},
    { src: image3, title: 'GOOGLE'},
  ];

  return (
    <div className="section2-container">
      <div className="section2-content">
        <div className="section2-text-content">
          <h1 className="header">КОМАНДООБРАЗОВАНИЕ</h1>
        </div>

        {/* 3x3 Grid */}
        <div className="team-grid">
          {gridItems.map((item, index) => (
            <div className="grid-card" key={index}>
              <div className="card-image-wrapper">
                <img src={item.src} alt={item.title} />
              </div>
              <div className="card-text">
                <h3 className="card-title">{item.title}</h3>
                <p className="card-subtitle">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
    
}