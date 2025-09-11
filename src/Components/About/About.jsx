import React from 'react'
import './About.css'
import  theme_pattern from'../../assets/theme_pattern.svg'
import profile_img from '../../assets/myPhoto.jpg'; 
const About = () => {
  return (
    <div id='about' className='about'>
      <div className="about-title">
        <h1>About me</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img src={profile_img} alt="My Photo" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>Frontend developer with a passion for crafting intuitive, responsive web interfaces using React and modern design principles.</p>
            <p>I turn abstract ideas into pixel-perfect user experiences that feel as good as they look.</p>
          </div>
          <div className="about-skills">
            <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}} /></div>
            <div className="about-skill"><p>React JS</p><hr style={{width:"70%"}} /></div>
            <div className="about-skill"><p>JavaScript</p><hr style={{width:"60%"}} /></div>
            <div className="about-skill"><p>Java</p><hr style={{width:"50%"}} /></div>
            <div className="about-skill"><p>Data Structure and Algrothims</p><hr style={{width:"50%"}} /></div>
            <div className="about-skill"><p>C++ & C </p><hr style={{width:"50%"}} /></div>
          </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
         <h1>5+</h1>
         <p>SELF-LEARNING PROJECTS</p>
        </div>
        <hr />
        <div className="about-achievement">
         <h1>3+</h1>
         <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="about-achievement">
         <h1>5+</h1>
         <p>CERTIFICATION EARNED</p>
        </div>
      </div>
    </div>
  )
}

export default About;
