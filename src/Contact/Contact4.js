import React from 'react'
import './Contact4.css';
const Contact4 = (props) => {
  return (
    <>
    
    <div className='flex'>
        <div className='flex1'>
        <ul>
        <h4 >Name</h4>
            {props.data1.map((item,index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
        </div>
        <div className='flex2'>
        <ul>
        <h4 >District</h4>
            {props.data2.map((item,index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
        </div>
        <div className='flex3'>
        <ul>
        <h4 >Phone No</h4>
        {props.data3.map((item,index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
        </div>
        <div className='flex4'>
            <ul>
                <h4>Email</h4>
                {props.data4.map((item,index) => (
                <li key={index}>{item}</li>
            ))}
            </ul>
        </div>
        </div>
    
    </>
  )
}

export default Contact4