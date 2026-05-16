import React, { useState } from 'react'
import './Service2.css';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
const Service2= () => {
    const [first, setfirst] = useState("")
    const handleFirst = (e) => {
        setfirst(e.target.value)
    }
    const [phn, setphn] = useState("")
    const handlePhn = (e) => {
        setphn(e.target.value)
    }
    // const [dob, setdob] = useState("")
    // const handleProblem = (e) => {
    //     setdob(e.target.value)
    // }
    const [email, setemail] = useState("")
    const handleEmail = (e) => {
        setemail(e.target.value)
    }
    
    // const [firstError, setfirstError] = useState(false)
    // const [lastError, setlastError] = useState(false)
    // const [phnError, setphnError] = useState(false)
    // const [dobError, setdobError] = useState(false)
    // const [emailError, setemailError] = useState(false)
    const home = useNavigate()
    const handlehome = () => {
        home('/home')
    }
    
    const handleFinish = () => {
      if(first===""||Text===""||phn===""|| text===""||email==="")
      {
        alert("Please fil the form")
      }
      else{
        alert("Your request sent")
      }
    }
    const [Text, setText] = useState('');
    const handleChange1 = (event) => {
        setText(event.target.value);
    };
    const [text, settext] = useState('');
    const handleChange = (event) => {
        settext(event.target.value);
    };
    
  return (
    <div>
        <Button variant='text' color='black' onClick={handlehome}>exit</Button>
        <center>
        <label className='desi1'>Name</label>
        <input onChange={handleFirst} style={{marginLeft:"15px",borderRightStyle:"groove",borderBottomStyle:"groove",height:"30px",width:"250px",position:"relative",left:"50px"}}></input><br></br><br></br>
        <label  className='desi2'>Phone No</label>
        <input onChange={handlePhn} style={{marginLeft:"15px",borderRightStyle:"groove",borderBottomStyle:"groove",height:"30px",width:"250px",position:"relative",left:"38px"}}></input><br></br><br></br>
        <label  className='desi3'>Email</label>
        <input onChange={handleEmail} style={{marginLeft:"45px",borderRightStyle:"groove",borderBottomStyle:"groove",height:"30px",width:"250px",position:"relative",left:"40px"}}></input><br></br><br></br>
        <label  className='desi4'>Address</label>
        <textarea value={Text} onChange={handleChange1} rows="4" cols="33" placeholder="Type" style={{position:"relative",left:"260px",borderColor:"black",borderStyle:"solid",borderWidth:"2px"}}></textarea>
        <label  className='desi5'>Problem</label>
        <textarea value={text} onChange={handleChange} rows="4" cols="33" placeholder="Type" style={{position:"relative",left:"-65px",top:"90px",borderColor:"black",borderStyle:"solid",borderWidth:"2px"}}></textarea>
        <Button variant='contained' color='success' onClick={handleFinish} style={{position:"relative",top:"150px",left:"-325px"}}>Submit</Button>
        
        </center>
    </div>
  )
}

export default Service2

