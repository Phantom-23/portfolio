import React from 'react';
import './Skills.css';
import CP from '../../Assests/CP.jpg';
import WEB from '../../Assests/WEB.png';

const Skills=()=> <section id="skills">
  <span className="sectionEyebrow">A LITTLE ABOUT ME</span>
  <h2 className="skillTitle">Experience & expertise</h2>
  <p className="skillDesc">I enjoy building thoughtful interfaces, writing maintainable application code and solving challenging problems with data structures and algorithms.</p>
  <div className="experienceCard">
    <div className="experienceTop"><div><span className="experienceCompany">Deloitte</span><h3>Analyst · Salesforce Developer</h3></div><span className="experienceDate">Jul 2025 — Present</span></div>
    <p>Developing Salesforce applications using LWC, Apex, HTML, CSS and JavaScript. Delivered an Investment Record experience that improved navigation and access to key information by 40%, completing delivery in 60% of the estimated timeline.</p>
    <div className="skillTags"><span>Salesforce LWC</span><span>Apex</span><span>JavaScript</span><span>HTML & CSS</span><span>SOQL</span></div>
    <p className="experienceImpact">Optimized application code by reducing unnecessary DML operations and SOQL queries by 70%, while following platform best practices.</p>
  </div>
  <div className="skillBars">
    <div className="skillBar"><img src={CP} alt="" className="skillBarImg"/><div className="skillBarText"><h2>Competitive programming</h2><p>Codeforces Specialist with a 1,000+ day streak and 1,100+ problems solved. Also active on LeetCode and CodeChef, continuously sharpening algorithmic thinking and problem-solving.</p><div className="skillTags"><span>C++</span><span>Data structures</span><span>Algorithms</span><span>Problem solving</span></div></div></div>
    <div className="skillBar"><img src={WEB} alt="" className="skillBarImg"/><div className="skillBarText"><h2>Software & web development</h2><p>Experience building React interfaces and Salesforce business applications, with a strong foundation in object-oriented programming, databases and frontend development.</p><div className="skillTags"><span>React</span><span>JavaScript</span><span>Python</span><span>SQL</span><span>HTML/CSS</span></div></div></div>
  </div>
  <div className="educationStrip"><div><span className="sectionEyebrow">EDUCATION</span><h3>B.Tech · Computer Science and Business Systems</h3><p>VNR VJIET, Hyderabad · 2021–2025</p></div><strong>8.0 CGPA</strong></div>
</section>;
export default Skills;