import React, { useState } from 'react'
import Button from '@mui/material/Button';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Stack from '@mui/material/Stack';
import "./Home1.css";
import { Link, useNavigate } from 'react-router-dom';

export default function Home1() {
  
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef(null);
  const navigate = useNavigate();
  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event,path="/") => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }

    setOpen(false);
    if(path){
        navigate(path);
    }
  };

  function handleListKeyDown(event) {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  // return focus to the button when we transitioned from !open -> open
  const prevOpen = React.useRef(open);
  React.useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current.focus();
    }

    prevOpen.current = open;
  }, [open]);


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
    <Stack direction="row" spacing={2}>
      
      <div>
        <div className='algin'>
            <div className='picture'>
            <div className='bigcircle'></div>
            <div className='ear1'></div>
            <div className='ear2'></div>
            <div className='eye1'></div>
            <div className='eye2'></div>
            <div className='nose'></div>
            <h1 className='title'>Social Service System</h1>
            <h5 className='Login'><Link to='/' className='link1'>Login</Link></h5>
            <h5 className='Signup'><Link to='/signup' className='link2'>SignUp</Link></h5>
            </div>
        <Button className='button'
        style={{color:"black"}}
          ref={anchorRef}
          id="composition-button"
          aria-controls={open ? 'composition-menu' : undefined}
          aria-expanded={open ? 'true' : undefined}
          aria-haspopup="true"
          onClick={handleToggle}
        >
          ⫶
        </Button>
        </div>
        <div >
      <ul className='boxes'>
    <li><Link className='navbar'>Home</Link></li><br></br>
    <li><Link className='navbar' to='/About'>About</Link></li><br></br>
    <li><Link className='navbar' to='/Contact1'>Contact</Link></li>
    <li><Link className='navbar1'>Features</Link></li><br></br>
          </ul>
    </div>
    <div className='heads'>
      <h3>Social Works</h3>
    </div>
    <div className='boxes1'>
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
    <div className='unlist'>
      <h2>Social Service Sectors:</h2>
       <ol>
        {
          arr1.map((val,ind) => (
            <li key={ind}>{val}</li>
          ))
        }
       </ol>
    </div>
    <div className='aligns1'>
      <div className='aligns2'>
      <h2>Do you like our app?  </h2>
      <h2 style={{marginLeft:"10px",color:"violet"}}>{like}</h2>
      <h2 style={{marginLeft:"20px",color:"violet"}}>{nolike}</h2>
      </div>
      <button onClick={handlelike} style={{marginLeft:"230px"}} >❤️</button>
      <button onClick={handlenolike} style={{marginLeft:"10px"}}>💔</button>
    </div>
        <Popper
          open={open}
          anchorEl={anchorRef.current}
          role={undefined}
          placement="bottom-start"
          transition
          disablePortal
        >
          {({ TransitionProps, placement }) => (
            <Grow
              {...TransitionProps}
              style={{
                transformOrigin:
                  placement === 'bottom-start' ? 'left top' : 'left bottom',
              }}
            >
              <Paper>
                <ClickAwayListener onClickAway={handleClose}>
                  <MenuList
                    autoFocusItem={open}
                    id="composition-menu"
                    aria-labelledby="composition-button"
                    onKeyDown={handleListKeyDown}
                  >
                   <MenuItem onClick={(e) => handleClose(e,'/Profile')}>Profile</MenuItem>
                   <MenuItem onClick={(e) => handleClose(e,"/")}>Logout</MenuItem>
                  </MenuList>
                </ClickAwayListener>
              </Paper>
            </Grow>
          )}
        </Popper>
      </div>
    </Stack>
  );
}
