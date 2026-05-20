import './Section_4.css'
import kapibara from '../../assets/pngtree-background-capybara-png-image_18653730.png'

export default function Section_4() {
    return (
        <div className='section-container'>

            <div className="section-content">

                <div className="section-text-content">
        
                 
                    <h1 className='header'>О НАС</h1>
                    
                 
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolor eos odio, iure architecto sapiente adipisci commodi eveniet optio unde incidunt facere, illo, fugit in non distinctio at ducimus esse quos? Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas reprehenderit porro qui nulla rerum dolorem, voluptatibus, maiores animi minus sed cumque, voluptatem nesciunt quos incidunt nisi facere magnam fugiat ab.</p>
                </div>
                
                {/* <div className="infographic-content">
                    <img src={basis_1} alt="" />
                    <img src={basis_2} alt="" />
                    <img src={basis_3} alt="" />
                    <img src={basis_4} alt="" />
                    <img src={basis_5} alt="" />
                    <img src={basis_6} alt="" />
                    <img src={basis_7} alt="" />
                    
                </div> */}
                
            </div>
            <div className='kapibara'>
                <img src={kapibara} alt="" className='kapibara' />
            </div>
            
        </div>
        
        
    );
}