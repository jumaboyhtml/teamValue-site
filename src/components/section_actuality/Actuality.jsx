import { useState } from 'react';
import './Actuality.css';
import image1 from "../../assets/результаты опроса/1.png";
import image2 from "../../assets/результаты опроса/2.png";
import image3 from "../../assets/результаты опроса/3.png";
import image4 from "../../assets/результаты опроса/4.png";
import image5 from "../../assets/результаты опроса/5.png";
import image6 from "../../assets/результаты опроса/6.png";
import image7 from "../../assets/результаты опроса/7.png";
import image8 from "../../assets/результаты опроса/8.png";
import image9 from "../../assets/результаты опроса/9.png";
import image10 from "../../assets/результаты опроса/10.png";
import image11 from "../../assets/результаты опроса/11.png";
import image12 from "../../assets/результаты опроса/12.png";
import image13 from "../../assets/результаты опроса/13.png";

export default function Actuality() {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  const gridItems = [
    { src: image1 },
    { src: image2 },
    { src: image3 },
    { src: image4 },
    { src: image5 },
    { src: image6 },
    { src: image7 },
    { src: image8 },
    { src: image9 },
    { src: image10 },
    { src: image11 },
    { src: image12 },
    { src: image13 },
  ];

  return (
    <div className="actuality-wrapper">
      <div className="collapsible-header" onClick={toggleVisibility}>
        <h1 className='header'>{isVisible ? "▼ Актуальность" : "▶ Актуальность"}</h1>
        <p>Современные средства информации и коммуникации, несмотря на кажущуюся связанность мира, всё чаще подменяют живое общение поверхностными цифровыми контактами. Это снижает уровень социализации, ослабляет навыки эмпатии и конструктивного диалога — а значит, напрямую мешает эффективной работе в команде: от постановки общих целей до разрешения конфликтов и достижения синергии.</p>
      </div>
      {isVisible && (
        <div className="results-container">
          {gridItems.map((item, index) => (
            <div className="result" key={index}>
              <img src={item.src} alt={`Diagram ${index + 1}`} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
// import { useState } from 'react';
// import './Actuality.css'
// import image1 from "../../assets/результаты опроса/1.png"
// import image2 from "../../assets/результаты опроса/2.png"
// import image3 from "../../assets/результаты опроса/3.png"
// import image4 from "../../assets/результаты опроса/4.png"
// import image5 from "../../assets/результаты опроса/5.png"
// import image6 from "../../assets/результаты опроса/6.png"
// import image7 from "../../assets/результаты опроса/7.png"
// import image8 from "../../assets/результаты опроса/8.png"
// import image9 from "../../assets/результаты опроса/9.png"
// import image10 from "../../assets/результаты опроса/10.png"
// import image11 from "../../assets/результаты опроса/11.png"
// import image12 from "../../assets/результаты опроса/12.png"
// import image13 from "../../assets/результаты опроса/13.png"





// export default function Actuality () {
//     const gridItems = [
//         { src: image1},
//         { src: image2},
//         { src: image3},
//         { src: image4},
//         { src: image5},
//         { src: image6},
//         { src: image7},
//         { src: image8},
//         { src: image9},
//         { src: image10},
//         { src: image11},
//         { src: image12},
//         { src: image13},
        
//       ];
//     return (

//     <div className="results-container">
//          {gridItems.map((item, index) => (
//             <div className="result" key={index}>
//                 <img src={item.src} alt="" />
            
//         </div>))}
//     </div>
//     );
// }

// {/* <img src={image1} alt="" />
//             <img src={image2} alt="" />
//             <img src={image3} alt="" />
//             <img src={image4} alt="" />
//             <img src={image5} alt="" />
//             <img src={image6} alt="" />
//             <img src={image7} alt="" />
//             <img src={image8} alt="" />
//             <img src={image9} alt="" />
//             <img src={image10} alt="" />
//             <img src={image11} alt="" />
//             <img src={image12} alt="" />
//             <img src={image13} alt="" />
//              */}