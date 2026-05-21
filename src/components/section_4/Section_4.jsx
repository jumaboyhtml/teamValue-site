import './Section_4.css'
import { useState } from 'react';
import image1 from "../../assets/5 блок/danil.png";
import image2 from "../../assets/5 блок/leha.png";
import image3 from "../../assets/5 блок/nikita.png";
import image4 from "../../assets/5 блок/vlad.png";
import image5 from "../../assets/5 блок/liza.jpg";
import image6 from "../../assets/5 блок/maryana.jpg";



export default function Section_4() {

    const [isVisible, setIsVisible] = useState(false);
    const [isSoftwareVisible, setIsSoftwareVisible] = useState(false);

    const toggleVisibility = () => {
        setIsVisible(!isVisible);
    };
    const toggleSoftware = () => {
    setIsSoftwareVisible(!isSoftwareVisible);
    };

    const gridItems = [
        {title: "Данил Аликашов", subtitle1: "ЦК: Разработка веб сайта", subtitle2: "ОРГ: Поиск информации", src: image1 },
        {title: "Алексей Кужелев", subtitle1: "ЦК: Разработка веб сайта", subtitle2: "ОРГ: Поиск информации", src: image2 },
        {title: "Никита Попов", subtitle1: "ЦК: Разработка веб сайта ", subtitle2: "ОРГ: Поиск информации", src: image3 },
        {title: "Владислав Вырва", subtitle1: "ЦК: Разработка веб сайта", subtitle2: "ОРГ: Поиск информации",src: image4 },
        {title: "Елизавета Меленьтева", subtitle1: "ЦК: Разработка веб сайта", subtitle2: "ОРГ: Поиск информации",src: image5 },
        {title: "Марьяна Шалагина", subtitle1: "ЦК: Разработка веб сайта", subtitle2: "ОРГ: Поиск информации",src: image6 },
      
      ];
    return (
        <div className="staff-container">

            <div className="section2-text-content">
                    <h1 className="header">О НАС</h1>
            </div>

            <div className='staff-content'>
                {gridItems.map((item, index) => (
                    <div className="person-card" key={index}>

                        <div className="card-image-wrapper">
                            <img src={item.src}/>
                        </div>
                        
                        <div className="card-text">
                            <h3 className="card-title">{item.title}</h3>
                            <p className="card-subtitle">{item.subtitle1}</p>
                            <p className="card-subtitle">{item.subtitle2}</p>
                        </div>
                    
                    </div>
                    ))}
            </div>

            <div className="collapsible-header" onClick={toggleVisibility}>
                <h1 className='header'>{isVisible ? "▼ Литература" : "▶ Литература"}</h1>
            </div>
            {isVisible && (
                <div className="literature-container">
                    <ul className='literature-list'>
                        <li>
                            <p>Ситников В. Л. Педагогика общей заботы – источник современной психологии командообразования // Российский гуманитарный журнал. — 2014. — Т. 3, № 2. — С. 86-97. — Электронный ресурс. — URL: https://www.elibrary.ru/item.asp?id=21503948 (дата обращения 21.05.2026).</p>
                        </li>
                        <li>
                            <p>Яроцкая А. А. Методы развития командообразования в крупных компаниях России / Северный Кавказ: пространственное развитие и человеческий капитал : материалы Международного форума (Пятигорск, 19 мая 2018 г.). В 2 т. Т. 2. — Пятигорск : Северо-Кавказский институт-филиал РАНХиГС, 2018. — С. 267-270. — Электронный ресурс. — URL: https://www.elibrary.ru/item.asp?id=43078506 (дата обращения 21.05.2026).</p>
                        </li>
                        <li>
                            <p>Вышиваная Е. Н. Исторические аспекты командообразования // ЦИТИСЭ. — 2023. — № 1 (35). — С. 131-143. — Электронный ресурс. — URL: https://www.elibrary.ru/item.asp?id=50750099 (дата обращения 21.05.2026).</p>
                        </li>
                        
                    </ul>
                </div>
            )}
            <div className="collapsible-header" onClick={toggleSoftware}>
                <h1 className='header'>{isVisible ? "▼ Используемые программы" : "▶ Используеммые программы"}</h1>
            </div>
            {isSoftwareVisible && (
                <div className="soft-container">
                    <ul className='soft-list'>
                        <li>
                            <p>VS Code</p>
                        </li>
                        <li>
                            <p>Figma</p>
                        </li>
                        <li>
                            <p>Paint.NET</p>
                        </li>
                        
                    </ul>
                </div>
            )}
        </div>
        
        
        
    );
}