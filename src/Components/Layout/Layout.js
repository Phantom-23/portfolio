import React,{useEffect} from 'react';
import {Outlet} from 'react-router-dom';
import Footer from '../Footer/Footer.js';

const Layout=()=>{
  useEffect(()=>{
    if(sessionStorage.getItem('portfolio-visit-notified'))return;
    sessionStorage.setItem('portfolio-visit-notified','1');
    fetch('/.netlify/functions/visitor-notify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({path:window.location.pathname,referrer:document.referrer||'Direct visit'})}).catch(()=>{});
  },[]);
  return <><Outlet/><Footer/></>;
};
export default Layout;