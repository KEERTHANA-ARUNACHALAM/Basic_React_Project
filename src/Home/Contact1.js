
/*import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import React, { useState } from 'react'


const Contact1 = () => {
    const list = [
       { name: "Sridhar,Ariyalur,9150005679,abcde@gmail.com",path:"/"},
       {name: "Durga,Chengalpattu,5423873401,tydgs@gmail.com",path:"/"},
       {name: "Subha,Chennai,9873425162,adres@gmail.com",path:"/"},
       {name: "Gayathri,Coimbatore,7654309871,qwerst@gmail.com",path:"/"},
       {name: "Dharshini,Cuddalore,8094537123,bgtdr@gmail.com",path:"/"},
       {name: "Akshaya,Ramanthapuram,9150056818,opiyte@gmail.com",path:"/"},
       {name: "Deva,Ranipet,9150056859,mnbgfd@gmail.com",path:"/"},
      {name:  "Kaviya,Salem,9150056800,ertyr@gmail.com",path:"/"},
       {name: "Mithra,Sivagangai,9150056897,poiyyr@gmail.com",path:"/"},
       {name: "Anu,Sivagangai,9150057019,ahycsc@gmail.com",path:"/"},
    ];
    
    const home = useNavigate()
    const handlehome = () => {
        home('/home1')
    };

    const [filteredData,setData] = useState(list);
   
    const onChange1 = (e) => {
      const searchTerm = e.target.value.toLowerCase();
      if(searchTerm===""){
        setData(list);
      }else{
        const data=list.filter((d) => d.name.toLowercase().includes(searchTerm));
        setData(data);
      }
    };
  return (
    <>   
     <Button variant='text' color='black' onClick={handlehome}>exit</Button>
    <input type="text" onChange={onChange1} className="list00" placeholder="Search Contacts"/>
    <br/>
    <br/>
    {filteredData && filteredData.map((item) => (
      <ul key={item.name}>
        <li>
          <Link to={item.path}>{item.name}</Link>
        </li>
      </ul>
    ))}
    </>
  );
}

export default Contact1*/


import React, { useState } from 'react';
import './Contact1.css';

import { Link ,useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';

const Contact1 = () => {

  const home = useNavigate()
    const handlehome = () => {
        home('/home1')
    };
  const list = [

    { name: "Sridhar,Ariyalur,9150005679,abcde@gmail.com",path:"/Service1"},
       {name: "Durga,Chengalpattu,5423873401,tydgs@gmail.com",path:"/"},
       {name: "Subha,Chennai,9873425162,adres@gmail.com",path:"/"},
       {name: "Gayathri,Coimbatore,7654309871,qwerst@gmail.com",path:"/"},
       {name: "Dharshini,Cuddalore,8094537123,bgtdr@gmail.com",path:"/"},
       {name: "Akshaya,Ramanthapuram,9150056818,opiyte@gmail.com",path:"/"},
       {name: "Deva,Ranipet,9150056859,mnbgfd@gmail.com",path:"/"},
      {name:  "Kaviya,Salem,9150056800,ertyr@gmail.com",path:"/"},
       {name: "Mithra,Sivagangai,9150056897,poiyyr@gmail.com",path:"/"},
       {name: "Anu,Sivagangai,9150057019,ahycsc@gmail.com",path:"/"},
  ];

  const [filteredData, setData] = useState(list);

  const onChange1 = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    if (searchTerm === "") {
      setData(list);
    } else {
      const data = list.filter((d) => d.name.toLowerCase().includes(searchTerm));
      setData(data);
    }
  };

  return (
    <div>
      <Button variant='text' color='black' onClick={handlehome}>←</Button>
      
       <h1 className='ecm'>Social Service Contact Numbers</h1>
        <input 
          type="text"
          onChange={onChange1}
          className='contact'
          placeholder="Search Contacts"
        />
        <br />
        <br />
        
        {filteredData && filteredData.map((item) => (
          <ul key={item.name} style={{listStyleType:"none"}} className='contact1'>
            <li>
              <Link to={item.path} style={{textDecoration:"none"}}>{item.name}</Link>
            </li>
          </ul>
        ))}
      
    </div>
  );
};

export default Contact1;