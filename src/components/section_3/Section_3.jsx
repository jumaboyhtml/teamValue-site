import './Section_3.css'
import image1 from '../../assets/4 block/game.png'
import image2 from '../../assets/4 block/images/capibaraframe1.png'
import image3 from '../../assets/4 block/images/capibaraframe2.png'
import image4 from '../../assets/4 block/images/capibaraframe3.png'


export default function Section_3() {
    return (
        <div className='section3-container'>

            <div className="section3-content">

                <div className="content-header">
                    <h1 className='header'>ИГРА</h1>
                </div>
                
                <div className="infographic-content">
                    <img src={image1} alt="" />
                    
                    <div className="imagesrow1">
                        
                        <img src={image2} alt="" style={{transform: 'rotate(-10deg)'}} />
                        <img src={image3} alt="" style={{transform: 'rotate(-10deg)'}} />
                        
                    </div>

                    <div className="imagesrow2">
                        
                        <img src={image2} alt="" style={{transform: 'rotate(10deg)'}} />
                        <img src={image3} alt="" style={{transform: 'rotate(10deg)'}} />
                        
                    </div>

                

                </div>
                
                
                <div className="infographic-text">
                    <div className="leftext">
                        <h1 className='header'>ЦЕЛЬ ИГРЫ</h1>
                        <p>Обеспечить развитие у молодёжи компетенций для успешной командной  работы, включая умение выстраивать взаимодействие, договариваться, поддерживать  коллег и достигать общих целей.</p>
                    </div>
                    <div className="rightext">
                        <h1 className='header'>ПРАВИЛА ИГРЫ</h1>
                        <p>
                            Нашей командой был проведен опрос, среди студентов ТюмГУ, целью которого было выяснить то, как люди относятся к работе в команде.
                        </p>
                    </div>
                </div>

            </div>
        </div>
        
    );
}