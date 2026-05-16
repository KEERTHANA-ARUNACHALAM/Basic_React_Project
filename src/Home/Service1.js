import React, { useState } from 'react'
import "./Service1.css";
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';


export const Service1 = () => {
  const [like, setlike] = useState(1534);
  const handlelike = () => {
    setlike(like+1);
  }
  const navigate = useNavigate()
   const handleService2 = () => {
     navigate("/Service2")
   } 

  return (
    <>
    <div className='bar'>
      <h1 className='heads1'>New Hope And New Life Charity</h1></div>
      <div>
        <img className='images1' src='https://tse1.mm.bing.net/th?id=OIP.stpprFD-QdRXbWvqk-BwAQHaEJ&pid=Api&P=0&h=180' alt='image'></img>
      </div>
      <div>
        <img className='images2' src='https://tse4.mm.bing.net/th?id=OIP.awti43ZNE1KCMgicV2CcQgHaEU&pid=Api&P=0&h=180' alt='image'></img>
      </div>
      <div>
        <img className='images3' src='https://serudsindia.org/wp-content/uploads/2019/11/R_83911-cropped-1-1920x1080.jpg' alt='image'></img>
      </div>
      <div>
        <img className='images4' src='https://tse3.mm.bing.net/th?id=OIP.ub7tvKhFkTS8BHY2z1UodgHaE8&pid=Api&P=0&h=180' alt='image'></img>
      </div>
      
     <button onClick={handlelike} className='alignment1' >❤️</button>
      <h2 style={{color:"violet"}} className='alignment2'>{like}</h2>
      <div className='alignment3'>
      <p>We are helping lots of orphan people,widow women,women education etc.......</p>
      <p>Do you need our help? Please click below button...</p>
      </div>
      <Button variant='contained' color="success" className='alignment4' onClick={handleService2}>Click</Button>
      
    </>
  )
}
