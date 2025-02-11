import React, { useEffect, useState } from 'react';
import './header.css';
import logo from './logo-removebg-preview.png';

export default function Header() {
    function CustomLink({ href, children, onClick }) {
        const path = window.location.pathname;
        return (
            <li className={path === href ? "active" : ""} onClick={onClick}>
                <a href={href}>{children}</a>
            </li>
        );
    }
    const [currentDateTime, setCurrentDateTime] = useState(new Date());

    useEffect(() => {
      const intervalId = setInterval(() => {
        setCurrentDateTime(new Date());
      }, 1000);
  
      return () => clearInterval(intervalId); 
    }, []);
    return (
        <>
            <section id='header-section'>
                <div id='header-cont'>
                    <div id='mainicon'>
                   
                           <div id='iconi'> <a href='/'><img src={logo} alt='SPK-HUB'  id='logo'/></a></div>
                            <ol>
                        
                        <CustomLink href='/'>Home</CustomLink>
                        <CustomLink href='/about'>About</CustomLink>
                        <CustomLink href='/marketplace'>Market Place</CustomLink>
                        <CustomLink href='/farmingguidance'>Farming Guidance</CustomLink>
                        <CustomLink href='/kavulu'>Kavulu Initiative</CustomLink>
                        <CustomLink href='/waste'>Waste Management</CustomLink>
                        <CustomLink href='/aiinsights'>AI Insights</CustomLink>                
                        <CustomLink href='/contact'>Contact</CustomLink>
                    </ol> </div>
                   
                </div>
            </section>
        </>
    );
}
