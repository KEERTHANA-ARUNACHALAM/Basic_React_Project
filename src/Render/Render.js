import React, { useState } from 'react'
import './Render.css';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
const Render = () => {
    const [first, setfirst] = useState("")
    const handleFirst = (e) => {
        setfirst(e.target.value)
    }
    const [last, setlast] = useState("")
    const handleLast = (e) => {
        setlast(e.target.value)
    }
    const [phn, setphn] = useState("")
    const handlePhn = (e) => {
        setphn(e.target.value)
    }
    const [dob, setdob] = useState("")
    const handledob = (e) => {
        setdob(e.target.value)
    }
    const [email, setemail] = useState("")
    const handleEmail = (e) => {
        setemail(e.target.value)
    }
    const home = useNavigate()
    const handlehome = () => {
        home('/home')
    }
  return (
    <div>
        <Button variant='text' color='black' onClick={handlehome}>exit</Button>
        <center>
            <h1 className='design'>Profile</h1>
        <label className='design1'>FirstName</label>
        <input onChange={handleFirst} style={{marginLeft:"15px",borderRadius:"50px",borderRightStyle:"groove",borderBottomStyle:"groove"}}></input><br></br><br></br>
        <label  className='design1'>LastName</label>
        <input onChange={handleLast} style={{marginLeft:"15px",borderRadius:"50px",borderRightStyle:"groove",borderBottomStyle:"groove"}}></input><br></br><br></br>
        <label  className='design1'>Phone No</label>
        <input onChange={handlePhn} style={{marginLeft:"15px",borderRadius:"50px",borderRightStyle:"groove",borderBottomStyle:"groove"}}></input><br></br><br></br>
        <label  className='design1'>DOB</label>
        <input type='date' onChange={handledob} style={{marginLeft:"50px",borderRadius:"50px",borderRightStyle:"groove",borderBottomStyle:"groove",paddingLeft:"27px",paddingRight:"27px"}}></input><br></br><br></br>
        <label  className='design1'>Email</label>
        <input onChange={handleEmail} style={{marginLeft:"45px",borderRadius:"50px",borderRightStyle:"groove",borderBottomStyle:"groove"}}></input>
        <h1>{first}</h1>
        <h1>{last}</h1>
        <h1>{phn}</h1>
        <h1>{dob}</h1>
        <h1>{email}</h1>
        </center>
    </div>
  )
}

export default Render