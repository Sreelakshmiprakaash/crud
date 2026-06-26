import React, { useState } from 'react'
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Addform() {
  const[Name,setname]=useState("")
  const[Age,setage]=useState("")
  const[designation,setdesignation]=useState("")
  const[salary,setsalary]=useState("")
  const navigate =useNavigate();
  console.log(Name);
  console.log(Age);
  console.log(designation);
  console.log(salary);
  const addemployee=async(e)=>{
    e.preventDefault()
  const body={Name,Age,designation,salary}
try {
  const result=await axios.post("http://localhost:5000/addEmp",body)
  console.log(result)
  alert ("employee registered succesfully");
  navigate("/")
}
 catch (e) {
  console.log(e.response)
  alert(e.response.data.message)
}
  }
  return (
    <div>
      <Form className="mt-5 w-50 m-auto" onSubmit={addemployee}><Row>
        <Form.Label column lg={2}>
          Name
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Name of the employee" onChange={((e)=>setname(e.target.value))} />
        </Col>
      </Row>
       <Row>
        <Form.Label column lg={2}>
          Age
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Age"onChange={((e)=>setage(e.target.value))} />
        </Col>
      </Row>
       <Row>
        <Form.Label column lg={2}>
          Designation
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Designation" onChange={((e)=>setdesignation(e.target.value))} />
        </Col>
      </Row>
       <Row>
        <Form.Label column lg={2}>
          Salary
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Salary" onChange={((e)=>setsalary(e.target.value))}/>
          <div className="d-flex justify-content-center">
          <Button variant="success" type="submit">Save</Button>
          </div>
         </Col>
      </Row>
      </Form>
        

    </div>
  )
}

export default Addform
