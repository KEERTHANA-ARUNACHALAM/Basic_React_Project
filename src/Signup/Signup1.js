import { Email, Password, Person } from '@mui/icons-material'
import { Button } from '@mui/material'
import "./Signup.css"
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
const Signup1 = () => {
    const navigate = useNavigate()
    const handleLogin = () => {
      navigate("/")
    } 
    const regex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const [firstname, setfirstname] = useState("")
    const [secondname, setsecondname] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const [confirmpassword, setconfirmpassword] = useState("")
    const [firstError, setfirstError] = useState(false)
    const [secondError, setsecondError] = useState(false)
    const [emailError, setemailError] = useState(false)
    const [passwordError, setpasswordError] = useState(false)
    const [confirmpasswordError, setconfirmpasswordError] = useState("")
    const handleFirstName = (e) => {
      setfirstname(e.target.value)
    }
    const handleLastName = (e) => {
      setsecondname(e.target.value)
    }
    const handleEmail = (e) => {
      setemail(e.target.value)
    }
    const handlePassword = (e) => {
      setpassword(e.target.value)
    }
    const handleConfirmPassword = (e) => {
      setconfirmpassword(e.target.value)
    }
    const navigate1 = useNavigate()
    const handlelogin = (e) => {
       e.preventDefault()
       if(firstname===""&&secondname===""&&email===""&&password===""&&confirmpassword==="")
       {
          alert("Input field cannot be empty")
       }
       else if(firstname.length<3)
       {
          setfirstError(!firstError)
       }
       else if(secondname.length<3)
        {
           setsecondError(!secondError)
        }
       else if(!regex.test(email))
       {
        setemailError(!emailError)
       }
       else if(password.length<8)
       {
          setpasswordError(!passwordError)
       }
       else if(confirmpassword.length<8)
        {
           setconfirmpasswordError(!confirmpasswordError)
        }
       else
       {
        alert("SignUp successful")
        navigate1('/')
       }
      
    } 
  return (
    <div>
        <center>
        <h1 style={{textAlign:'center',color:'lavenderblush',fontStyle:'oblique'}}>Social Service System</h1>
        {/* <hr style={{
        height:.5,
        width:'500px',
        borderColor:'lavenderblush',
        borderStyle:'solid',
       }}/> */}
            <div className='Form1'>
                <form>
                <h3>Sign Up</h3>
                 <Person></Person><input type='text' placeholder='FirstName' required className='inputbox1' onChange={handleFirstName} /><br/><br/>
                 {firstError && <p>FirstName must be maximum 3 characters</p>}
                 <Person></Person> <input type='text' placeholder='LastName' required className='inputbox2' onChange={handleLastName}/><br/><br/>
                 {secondError && <p>LastNamestName must be maximum 3 characters</p>}
                 <Email></Email> <input type='text'placeholder='Email'required className='inputbox3'onChange={handleEmail}/><br/><br/>
                 {emailError && <p>Please enter valid email</p>}
                <Password></Password><input type='password' placeholder='Password'required className='inputbox4'onChange={handlePassword}/><br/><br/>
                {passwordError && <p>Password must be maximum 8 characters</p>}
                <Password></Password><input type='password' placeholder='Confirm Password' required className='inputbox5'onChange={handleConfirmPassword}/><br/><br/>
                {confirmpasswordError && <p>Password must be maximum 8 characters</p>}
                 {/* <input type='Submit' className='submit1' onClick={handlelogin}/><br/>  */}
                 <Button variant='outlined' style={{backgroundColor:"pink",color:"black",borderColor:"black",borderWidth:"2px",borderRadius:"20px"}} onClick={handlelogin}>Submit</Button>
                <p>Already have an account?<Button variant='text' style={{color:'pink',padding:'0px'}} onClick={handleLogin}>Login</Button></p>
                <div className='flex'>
                    <hr className='line'/>
                    <span className='text'>or</span>
                    <hr className='line'/>
                 </div>
                 <br/>
                 <Button variant="outlined" style={{color:'black',borderColor:'black'}}>Sign up with Google</Button>
                </form>
            </div>
        </center>
        <div className='c1'></div>
        <div className='c2'></div>
        <div className='c3'></div>
        <div className='c4'></div>
        <div className='c5'></div>
        <div className='c6'></div>
    </div>
  )
}

export default Signup1