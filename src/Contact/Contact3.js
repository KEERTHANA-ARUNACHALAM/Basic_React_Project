import React from 'react'
import Contact4 from './Contact4';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';

const Contact3 = () => {
    const arr1 = [
       "Sridhar",
       "Durga",
       "Subha",
       "Gayathri",
       "Dharshini",
       "Akshaya",
       "Deva",
       "Kaviya",
       "Mithra",
       "Anu",
    ];
    const arr2 = [
        "Ariyalur",
         "Chengalpattu",
         "Chennai",
         "Coimbatore",
         "Cuddalore",
         "Ramanthapuram",
         "Ranipet",
         "Salem",
         "Sivagangai",
         "Tenkasi"
    ];
    const arr3 = [
        "9150005679",
        "5423873401",
        "9873425162",
        "7654309871",
        "8094537123",
        "9150056818",
        "9150056859",
        "9150056800",
        "9150056897",
        "9150057019"
    ]
    const arr4 = [
        "abcde@gmail.com",
        "tydgs@gmail.com",
        "adres@gmail.com",
        "qwerst@gmail.com",
        "bgtdr@gmail.com",
        "opiyte@gmail.com",
        "mnbgfd@gmail.com",
        "ertyr@gmail.com",
        "poiyyr@gmail.com",
        "ahycsc@gmail.com",
    ]
    const home = useNavigate()
    const handlehome = () => {
        home('/home')
    }
  return (
    <>
     <Button variant='text' color='black' onClick={handlehome}>exit</Button>
    <center>
    <h1>Social Welfare Details</h1>
    <Contact4 data1={arr1} data2={arr2} data3={arr3} data4={arr4}/>
    </center>
    </>
  );
}

export default Contact3