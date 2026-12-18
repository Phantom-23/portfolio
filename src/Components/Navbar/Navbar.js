import React,{useEffect,useState} from 'react';
import {Link} from 'react-scroll';
import {Link as Jump,useLocation} from 'react-router-dom';
import Logo from '../../Assests/Logo.png';
import {CiChat1} from "react-icons/ci";
import {TbMenuDeep} from "react-icons/tb";
import {FiSun,FiMoon} from "react-icons/fi";
import './Navbar.css';

const Navbar=()=>{
  const [showMenu,setMenu]=useState(false);
  const [theme,setTheme]=useState(()=>localStorage.getItem('portfolio-theme')||'dark');
  const location=useLocation();
  useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('portfolio-theme',theme)},[theme]);
  const toggleTheme=()=>setTheme(value=>value==='dark'?'light':'dark');
  const close=()=>setMenu(false);
  return <nav className="navbar">
    <Jump to="/"><img src={Logo} alt="Rahul logo" className="logo"/></Jump>
    <div className="desktopMenu">
      <Jump to="/" className="destopMenuListItem">Home</Jump>
      {location.pathname==='/'&&<Link to="skills" smooth spy offset={-90} duration={450} className="destopMenuListItem">About</Link>}
      <Jump to="/resume" className="destopMenuListItem">Resume</Jump>
      <Jump to="/code" className="destopMenuListItem">Coding</Jump>
      <Jump to="/projects" className="destopMenuListItem">Projects</Jump>
      {location.pathname==='/'&&<Link to="contact" smooth spy offset={-90} duration={450} className="destopMenuListItem">Contact</Link>}
      <button className="themeToggle" onClick={toggleTheme} aria-label={theme==='dark'?'Switch to light mode':'Switch to dark mode'}>{theme==='dark'?<FiSun/>:<FiMoon/>}</button>
      {location.pathname==='/'&&<button className="desktopMenuBtn" onClick={()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}><CiChat1/> Contact me</button>}
    </div>
    <button className="themeToggle mobileThemeToggle" onClick={toggleTheme} aria-label="Toggle colour theme">{theme==='dark'?<FiSun/>:<FiMoon/>}</button>
    <span className="mobMenu" onClick={()=>setMenu(!showMenu)}><TbMenuDeep size={30}/></span>
    {showMenu&&<div className="navMenu">
      <Jump to="/" className="ListItem" onClick={close}>Home</Jump>
      <Jump to="/resume" className="ListItem" onClick={close}>Resume</Jump>
      <Jump to="/code" className="ListItem" onClick={close}>Coding</Jump>
      <Jump to="/projects" className="ListItem" onClick={close}>Projects</Jump>
      {location.pathname==='/'&&<Link to="contact" smooth offset={-90} duration={450} className="ListItem" onClick={close}>Contact</Link>}
    </div>}
  </nav>
};
export default Navbar;