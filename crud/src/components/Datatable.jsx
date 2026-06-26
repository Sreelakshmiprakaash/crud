import React, { useEffect, useState } from 'react'
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Datatable() {
  const [allemp,setallemp]=useState([])
  const getemployee=async()=> {
    try{
    const reqres= await axios.get("http://localhost:5000/getEmp")
   // console.log(reqres.data.employee)
    setallemp(reqres.data.employee)
  }
  catch(e){
    console.log(e.response)
  }
}
  //getemployee();
  useEffect(()=>{getemployee()},[])
  console.log(allemp)

  const deleteemployee=async(idd)=>{
    try{
      const reqres=await axios.delete(`http://localhost:5000/delemp/${idd}`)

      console.log(reqres)
      alert("delete successfully")
      getemployee();
    }
    catch(e){
      console.log(e)
    }
  }
  
  return (
    <div>
       <Table striped bordered hover>
      <thead>
        <tr>
          <th>No</th>
          <th> Name</th>
          <th>Age</th>
          <th>Designation</th>
          <th>Salary</th>
        </tr>
      </thead>
      <tbody>
        {allemp.map((emp,index)=>(
        <tr key={emp._id}>
          <td>{index+1}</td>
          <td>{emp.name}</td>
          <td>{emp.age}</td>
          <td>{emp.designation}</td>
          <td>{emp.salary}</td>
         <td><Button as={Link} to ={`/edit/${emp._id}`} variant="primary">edit</Button></td>
         <td><Button variant="danger" onClick={()=>deleteemployee(emp._id)}>Delete</Button></td>

         </tr>  
        
        ))}
         </tbody>
    </Table>
    </div>
  )
}

export default Datatable
