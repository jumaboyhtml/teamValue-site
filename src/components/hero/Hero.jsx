import './Hero.css'
import { useTypewriter, Cursor} from 'react-simple-typewriter'


export default function Hero() {

    const [text] = useTypewriter({
                    words: ['Работа в команде', 'Взаимодействие', 'Лидерство'], 
                    loop: {}})

    return(
        

        <div className="hero-content">
            
            <div className="text-container">
                <h1 className='header'>{text }</h1>
            </div>
            
        </div>
        
            
            

                
    );
}