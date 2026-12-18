import React from 'react';
import './Intro.css';
import {Link} from 'react-scroll';
import BGGOG from '../../Assests/BGGOG.png';
import {IoBag} from "react-icons/io5";

const Intro=()=> <section id="intro">
  <div className="introContent">
    <span className="hello">LINGALA RAHUL · SOFTWARE ENGINEER</span>
    <span className="introText">Building useful<br/>things with <span className="introName">code.</span></span>
    <p className="intropara">I'm a Deloitte Analyst who enjoys turning complex problems into clean, reliable software. I work with Salesforce, JavaScript and web technologies, and spend my free time solving algorithmic challenges.</p>
    <div className="heroActions">
      <Link to="contact" smooth spy offset={-90} duration={500}><button className="hireBtn"><span className="btnImg"><IoBag/></span> Let's connect</button></Link>
      <a className="heroTextLink" href="https://github.com/Phantom-23" target="_blank" rel="noreferrer">Explore my GitHub ↗</a>
    </div>
    <div className="heroMeta"><span><i/> Available for interesting opportunities</span><span>Hyderabad, India</span></div>
  </div>
  <img src={BGGOG} alt="" className="bg"/>
</section>;
export default Intro;