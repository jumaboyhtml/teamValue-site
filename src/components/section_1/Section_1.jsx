import './Section_1.css'
import image1 from '../../assets/2 block/samurai no bg.png'
import image2 from '../../assets/2 block/ancient no bg.png'
import image3 from '../../assets/2 block/spartan ai no bg.png'

export default function Section_1() {
   



  // Prepare data for 3x3 grid (cycles through the three images)
  const gridItems = [
    { src: image2, title: 'ДРЕВНИЙ ЧЕЛОВЕК'},
    { src: image3, title: 'СПАРТАНЦЫ'},
    { src: image1, title: 'САМУРАИ'},
  ];
    

   

  return (
    <div className="section1-container">
        <div className="section1-content">
            <div className="section1-text-content">
                <h1 className="header">ИСТОРИЯ КОМАНДООБРАЗОВАНИЯ</h1>
            </div>

        {/* 3x3 Grid */}

        <div className="history-grid">

            {gridItems.map((item, index) => (
                <div className="grid-card" key={index}>

                    <div className="card-image-wrapper">
                        <img src={item.src} alt={item.title} />
                    </div>

                    <div className="card-text">
                        <h3 className="card-title">{item.title}</h3>

                    </div>
                </div>
                ))
            }
        </div>
        
      </div>
      
    </div>
  );
}





// export default function Section_1() {
//     return (
//         <div className='section-container'>

//             <div className="section-content">

//                 <div className="section-text-content">
        
                 
//                     <h1 className='header'>ИСТОРИЯ КОМАНДООБРАЗОВАНИЯ</h1>
                    
                 
                    
//                 </div>

//                 <div className="infographic-content">
//                     <img src={image1} alt="" />
//                     <img src={image2} alt="" />
//                     <img src={image3} alt="" />
//                 </div>
                
               
                
//             </div>
//         </div>
        
//     );
// }