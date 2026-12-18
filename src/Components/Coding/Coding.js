import React,{useEffect,useState} from 'react';
import './Coding.css';
import {Link} from 'react-router-dom';
import LeetCode from '../../Assests/Leetcode.png';
import codechefimg from '../../Assests/codechefimg.jpg';
import codeforcesimg from '../../Assests/codeforcesimg.jpg';

const Coding=()=>{
  const [codeforcesData,setCodeforcesData]=useState(null);
  const [leetcodeRating,setLeetcodeRating]=useState(null);
  const [codechefRating,setCodechefRating]=useState(null);
  useEffect(()=>{
    fetch('https://codeforces.com/api/user.info?handles=PHANTOM_23').then(r=>r.json()).then(d=>setCodeforcesData(d.result?.[0]?.maxRating??null)).catch(()=>{});
    fetch('https://codechef-api.vercel.app/handle/say_nine').then(r=>r.json()).then(d=>setCodechefRating(d.highestRating??null)).catch(()=>{});
    fetch('https://alfa-leetcode-api.onrender.com/userContestRankingInfo/say_nine').then(r=>r.json()).then(d=>setLeetcodeRating(Math.ceil(d.data?.userContestRanking?.rating)||null)).catch(()=>{});
  },[]);
  const platforms=[
    {name:'Codeforces',image:codeforcesimg,handle:'PHANTOM_23',url:'https://codeforces.com/profile/PHANTOM_23',rating:codeforcesData,detail:'Specialist · 1,100+ problems solved',streak:'1,000+ day streak'},
    {name:'LeetCode',image:LeetCode,handle:'say_nine',url:'https://leetcode.com/say_nine/',rating:leetcodeRating,detail:'900+ problems solved · Top 5% globally',streak:'550+ day streak'},
    {name:'CodeChef',image:codechefimg,handle:'say_nine',url:'https://www.codechef.com/users/say_nine',rating:codechefRating,detail:'3-star coder · 230+ problems solved',streak:'Highest rating: 1,763'}
  ];
  return <main className="codingCards">
    <section className="codingProfileMain"><span className="sectionEyebrow">CONSISTENCY OVER EVERYTHING</span><h1>Competitive programming</h1><p>Tracking progress, one problem and one contest at a time.</p></section>
    <div className="codingHighlights"><div><strong>1,100+</strong><span>Codeforces problems</span></div><div><strong>1,000+</strong><span>Day Codeforces streak</span></div><div><strong>Specialist</strong><span>Codeforces rank</span></div><div><strong>5%</strong><span>LeetCode global ranking</span></div></div>
    <div className="codingProfile">{platforms.map(p=><section className="codingProfileDesc" key={p.name}><img src={p.image} alt="" className="codingPlatformImg"/><div className="profileTxt"><h3>{p.name}</h3><p>{p.detail}</p><p>{p.streak}</p><p className="liveRating">{p.rating!==null&&p.rating!==undefined?<>Live highest/contest rating: <strong>{p.rating}</strong></>:'Rating temporarily unavailable'}</p><p className="profileLinkTxt">Profile: <Link to={p.url} className="profileLink" target="_blank">{p.handle} ↗</Link></p></div></section>)}</div>
  </main>;
};
export default Coding;