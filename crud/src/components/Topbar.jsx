import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
// import Table from 'react-bootstrap/Table';


function Topbar() {
  return (
    <div>
      <Navbar className="bg-primary">

      <Container>
        <Navbar.Brand href="#home"className='text-white'>EMPLOYMENT-CRUD</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          {/* <Navbar.Text>
        <a href="# login" classname = 'text-white'>ADD NEW</a>
          </Navbar.Text> */}
              
               <Button as ={Link} to ='/register' variant="primary">ADD NEW</Button>

        </Navbar.Collapse>
      </Container>
    </Navbar>
      
    </div>
    
  )
}

export default Topbar

