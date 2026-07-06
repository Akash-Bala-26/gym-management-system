import React from 'react'
import './Frontpage.css'
import { useNavigate } from 'react-router-dom' ;
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import GoogleIcon from '@mui/icons-material/Google';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import CircleIcon from '@mui/icons-material/Circle';

export default function Frontpage() {
  const navigate = useNavigate();
  return (
    <div className="onu">

      <div className="two">

         <h3>🏋️ Beast Forces</h3>

      </div>
      
    <div className="one">
     

      <h1>Get Ready</h1> 
      <br />
      <p className='soo'>Shape your Body</p> 
      <p className='poo'>"The harder you work and the more prepared you are <br />
        for something, you're going to be able to persevere <br />
         through anything."</p> 

     <button className='btnn' onClick={()=> navigate("/login")} >Get Started</button>
    </div>
 

      <div className="icons">

          <FacebookOutlinedIcon />
          <GoogleIcon />
          <InstagramIcon />
          <WhatsAppIcon />
      </div>

    </div>
  )
}
