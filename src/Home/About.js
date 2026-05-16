import React from 'react'
import './About.css';
import {  useNavigate } from 'react-router-dom'
import { Button } from '@mui/material';
const About = () => {

    const home = useNavigate()
    const handlehome = () => {
        home('/home1')
    };
  return (
    <>
       <div className='frame'>
       <Button variant='text' color='black' onClick={handlehome}>←</Button>
       
       </div>
       <h3 className='aboutus'>About us</h3>
       <div className='designs1'></div>
       <div className='box1'>
        <h3 className='h1'>Welcome To Sociale Service App</h3>
        <p className='paras1'>At Social service app, we believe that social responsibility and community engagement are essential for creating a better world.
             Our mission is to connect individuals, organizations, and <br/>communities to promote social welfare and drive positive change.
        </p>
        <div className='disc1'></div>
        <div className='Disc1'> 
            <h1 className='h2'>Our Vision</h1>
            <p className='paras2'> To become the leading social service platform, empowering individuals and organizations to make a meaningful <br/>impact in their communities.</p>
        </div>
        <p style={{color:"black",position:"relative",top:"-340px",zIndex:"1",left:"130px"}}>•</p>
        <div className='disc2'></div>
        <div className='Disc2'>
            <h1 className='h3'>Our Story
            </h1>
            <p className='paras3'>Social Service App was founded by Keerthana with a passion for social service and community development. Our team consists of dedicated individuals from diverse backgrounds, united by a shared vision of creating a more compassionate and equitable society.
            </p>
        </div>
        <p style={{color:"black",position:"relative",top:"-750px",zIndex:"1",left:"530px"}}>•</p>
        <div className='disc3'></div>
        <div className='Disc3'>
            <h1 className='h4'>Our Impact
</h1>
            
            <p className='paras4'>Support vulnerable populations</p>
            <p className='paras4'>Promote social justice</p>
            <p className='paras4'>Inspire collective action</p>
            <p className='paras4'>Foster community engagement</p>
        </div>
        <p style={{color:"black",position:"relative",top:"-1160px",zIndex:"1",left:"930px"}}>•</p>
       </div>
       
    </>
  )
}

export default About