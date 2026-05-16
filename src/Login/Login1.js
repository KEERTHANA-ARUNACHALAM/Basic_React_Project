import React, { useState } from 'react'
import "./Login.css"
import { Email, Password, Person } from '@mui/icons-material'
import { Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'
const Login1 = () => {
   const navigate = useNavigate()
   const handleSignup = () => {
     navigate("/signup")
   } 
  const navigate1 = useNavigate()
  
    

  const regex= /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const [user, setuser] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [userError, setuserError] = useState(false);
  const [emailError, setemailError] = useState(false);
  const [passwordError, setpasswordError] = useState(false);
  const handleUser = (e) => {
    setuser(e.target.value)
  }
  const handleEmail = (e) => {
    setemail(e.target.value)
  }
  const handlePassword = (e) => {
    setpassword(e.target.value)
  }
  const handlehome = (e) => {
     e.preventDefault()
     if(user==="" && email==="" && password==="")
     {
      alert("Input field cannot be empty")
     }
     else if(user.length<3)
     {
        setuserError(!userError)
     }
     else if(!regex.test(email))
     {
       setemailError(!emailError)
     }
     else if(password.length<8)
     {
       setpasswordError(!passwordError)
     }
     else
     {
      alert("Login Successful")
      navigate1("/home1")
     }
    // navigate1("/home1")
  }
  return (
<div>
    
    <center>
    <h1 style={{textAlign:'center',color:'lavenderblush',fontStyle:'oblique'}}>Social Service System</h1>
    <hr style={{
        height:.5,
        width:'500px',
        borderColor:'lavenderblush',
        borderStyle:'solid',
       }}/>
        <div  className='Form'>
          <h3>Login</h3>
            <form>
            <Person></Person> <input type='text' placeholder='Username'  className='input1' onChange={handleUser}/>
            {userError && <p>Username must be maximum 3 characters</p>}
        <br/><br/>
        <Email></Email><input type='text' placeholder='Email'  className='input2' onChange={handleEmail}/><br/><br/>
        {emailError && <p>Please enter valid email</p>}
          <Password></Password><input type='password' placeholder='Password'  className='input3' onChange={handlePassword}/>
          {passwordError && <p>Password must be maximum 7 characters</p>}
          <Button variant="text" style={{color:'pink',paddingLeft:'160px'}}>Forget Password?</Button><br/><br/>
         
          {/* <input type='Submit' className='submit' onClick={handlehome}/>  */}
          <Button variant='outlined' style={{backgroundColor:"pink",color:"black",borderColor:"black",borderWidth:"2px",borderRadius:"20px"}} onClick={handlehome}>Submit</Button>
           <p>Don't have an account?<Button variant='text' style={{color:'pink',paddingLeft:'0px'}} onClick={handleSignup} >Signup</Button></p> 
            </form>
        </div>
        </center>
        <div className='maincircle'></div>
        <div className='circle1'></div>
        <div className='circle2'></div>
        <div className='circle3'></div>
        <div className='circle4'></div>
        <div className='circle5'></div>
        <div></div>
    </div>
   

  )
}

export default Login1