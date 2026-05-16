import React, { useState } from 'react'
import "./Home.css"
import { useNavigate } from 'react-router-dom'
const Home = () => {
  // const navi = useNavigate();
  // const handlecontact = () => {
  //     navi('/Contact1');
  // }
  // const navi1 = useNavigate();
  // const handleProfile = () => {
  //   navi1('/Profile')
  // }
  const [like, setlike] = useState(0);
  const handlelike = () => {
    setlike(like+1);
  }
  const[nolike,setnolike] = useState(0);
  const handlenolike = () => {
    setnolike(nolike+1);
  }
  const arr1 = [
    "Health and Wellness",
    "Housing and Homelessness",
    "Food and Nutrition",
    "Child and Family Services",
    "Disability Services",
    "Education and Youth Devolpment",
    "Community Building",
    "Emergency and Disaster Relief",
    "Refugee and immigrant Services",
    "Senior Services",
 ];
  return (
    <>
    <div className='A'>
     
    <div class="triangle"></div>
      <div className='smallcircle2'></div>
      <div className='smallcircle1'></div>
      <div className='cir2'></div>
      <div className='cir1'></div>
      <div className='cir'></div>
      <h1 className='a'>Social Service System</h1>
    </div>
    
    <div >
      <ul className='grid'>
    <li><a href="#" style={{textDecoration:"none"}}>Home</a></li><br></br>
    <li><a href="#" style={{textDecoration:"none"}} >Profile</a></li><br></br>
    <li><a href="#" style={{textDecoration:"none"}} >Service</a></li><br></br>
    <li><a href="#" style={{textDecoration:"none"}} >Contact</a></li>
          </ul>
    </div>
    <div className='para'>
      <h2>Social Service Sectors:</h2>
       <ol>
        {
          arr1.map((val,ind) => (
            <li key={ind}>{val}</li>
          ))
        }
       </ol>
    </div>
    <div className='align'>
      <div className='align1'>
      <h2>Do you like our service?  </h2>
      <h2 style={{marginLeft:"10px",color:"violet"}}>{like}</h2>
      <h2 style={{marginLeft:"20px",color:"violet"}}>{nolike}</h2>
      </div>
      <button onClick={handlelike} style={{marginLeft:"260px"}} >❤️</button>
      <button onClick={handlenolike} style={{marginLeft:"10px"}}>💔</button>
    </div>
    <div className='head'>
      <h3>Social Works</h3>
    </div>
    <div className='box'>
    </div>
    <div>
      <img className='image1'src='https://thumbs.dreamstime.com/z/helping-elderly-people-flat-vector-illustration-young-man-social-worker-volunteer-delivering-food-doing-purchases-old-senile-150920363.jpg?ct=jpeg' alt='image'></img>
    </div>
    <div>
      <img className='image2' src='https://thumbs.dreamstime.com/z/woman-men-wheelchair-vector-flat-design-illustration-young-smiling-friend-walk-disabled-young-waving-sunny-82522913.jpg?ct=jpeg' alt='image'></img>
    </div>
    <div>
      <img className='image3' src='https://i.pinimg.com/736x/5a/8b/71/5a8b71b1d1e85b45a45c2786cf02cd97.jpg' alt='image'></img>
    </div>
    <div>
      <img className='image4' src='https://img.freepik.com/free-vector/stylized-volunteer-team-giving-care-sharing-hope-isolated-flat-illustration-cartoon-group-characters-helping-poor-people-with-social-support-money_74855-14169.jpg' alt='image'></img>
    </div>
    <div>
      <img className='image5' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXzf20fEs3wO5CJtEV6Q_Y30BXQjDIwaSmemGePX1wfur4WR6W_7zz-RuPsIp7kNgpfWQ&usqp=CAU' alt='image'></img>
    </div>
    <div>
      <img className='image6' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCw_ww7gDQ7ph2D8Wy11ni6NHtIPVGZs-UdeRG0TFdPXCYwocswqLsW1ynaDvUQRGfLXI&usqp=CAU' alt='image'></img>
    </div>
    {/* <div className='B'></div> */}
    {/* <h1 className='outlined-text'>Keerthana</h1> */}
    
    </>
  )
}

export default Home