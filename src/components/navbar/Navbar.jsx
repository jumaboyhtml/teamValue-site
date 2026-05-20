import './Navbar.css'
import React, {useState, useEffect} from 'react'


export default function Navbar () {

    const [navBar, setNavbar] = useState(false);
    
    const changeBackground = () => {
        console.log(window.scrollY)
        if (window.scrollY >= 624) {
            setNavbar(true);
        } else {
            setNavbar(false);
        }
    }
    
    window.addEventListener('scroll', changeBackground);

    return (
        <div className="navContainer">
            <div className={navBar ? 'navBar active' : 'navBar'}>

                <div className="navLogo">
                    <a href="#">projectX</a>
                </div>

                <ul className='navMenu'>
                    <li><a href="#section1">ИСТОРИЯ</a></li>
                    <li><a href="#section2">КОМАНДООБРАЗОВАНИЕ</a></li>
                    <li><a href="#section3">ИГРА</a></li>
                    <li><a href="#section4">О НАС</a></li>
                </ul>
            </div>
        </div>
        
    );
}