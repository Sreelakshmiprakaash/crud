import React, { useEffect, useState } from 'react'
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function Editform() {
   const[Name,setname]=useState("")
    const[Age,setage]=useState("")
    const[designation,setdesignation]=useState("")
    const[salary,setsalary]=useState("")

    const navigate=useNavigate()

  const{id}=useParams()
  console.log(id)
  const getemployeedetails=async()=>{
       try{
    const res= await axios.get( `http://localhost:5000/getemployeedetails/${id}`)
    console.log(res.data.details.name);
    setname(res.data.details.name);
    setage(res.data.details.age);
    setdesignation(res.data.details.designation);
    setsalary(res.data.details.salary);

   
  }
  catch(e){
    console.log(e);
  }
  
}
useEffect(()=>{getemployeedetails()},[])

const updateemployee =async(e)=>{
  e.preventDefault()
  try{
      const body={Name,Age,designation,salary}

const res=await axios.put(`http://localhost:5000/updateemployee/${id}`,body)
console.log(res)
alert("update successfully")
navigate("/")

  }
  catch(e){
    console.log(e)
  }
}

  return (
    <div>
      <Form className="mt-5 w-50 m-auto" onSubmit={updateemployee}><Row>
        <Form.Label column lg={2}>
          Name
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Name of the employee"  value={Name} onChange={(e)=>setname(e.target.value)}/>
        </Col>
      </Row>
       <Row>
        <Form.Label column lg={2}>
          Age
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Age" value={Age} onChange={(e)=> setage(e.target.value)}/>
        </Col>
      </Row>
       <Row>
        <Form.Label column lg={2}>
          Designation
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Designation" value={designation} onChange={(e)=> setdesignation(e.target.value)}/>
        </Col>
      </Row>
       <Row>
        <Form.Label column lg={2}>
          Salary
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Salary" value={salary} onChange={(e)=> setsalary(e.target.value)}/>
          <div className="d-flex justify-content-center">
          <Button variant="success" type="submit">Save</Button>
          </div>
        </Col>
      </Row>
      </Form>
        
    </div>
  )
}

export default Editform
