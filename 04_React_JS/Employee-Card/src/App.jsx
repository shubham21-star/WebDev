
import React from 'react'
import EmployeeCard from './components/EmployeeCard';
import Navbar from './components/Navbar';
import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';


const App = () => {

  const [employees] = useState([
    {
      id: 1,
      name: "Aarav Sharma",
      employeeId: "EMP001",
      designation: "Software Engineer",
      bloodGroup: "O+",
      image: "https://randomuser.me/api/portraits/men/1.jpg"
    },
    {
      id: 2,
      name: "Priya Verma",
      employeeId: "EMP002",
      designation: "HR Manager",
      bloodGroup: "A+",
      image: "https://randomuser.me/api/portraits/women/1.jpg"
    },
    {
      id: 3,
      name: "Rahul Singh",
      employeeId: "EMP003",
      designation: "Frontend Developer",
      bloodGroup: "B+",
      image: "https://randomuser.me/api/portraits/men/2.jpg"
    },
    {
      id: 4,
      name: "Ananya Gupta",
      employeeId: "EMP004",
      designation: "UI/UX Designer",
      bloodGroup: "AB+",
      image: "https://randomuser.me/api/portraits/women/2.jpg"
    },
    {
      id: 5,
      name: "Vikash Kumar",
      employeeId: "EMP005",
      designation: "Backend Developer",
      bloodGroup: "O-",
      image: "https://randomuser.me/api/portraits/men/3.jpg"
    },
    {
      id: 6,
      name: "Neha Patel",
      employeeId: "EMP006",
      designation: "Data Analyst",
      bloodGroup: "B-",
      image: "https://randomuser.me/api/portraits/women/3.jpg"
    },
    {
      id: 7,
      name: "Rohit Mishra",
      employeeId: "EMP007",
      designation: "Project Manager",
      bloodGroup: "A-",
      image: "https://randomuser.me/api/portraits/men/4.jpg"
    },
    {
      id: 8,
      name: "Sneha Agarwal",
      employeeId: "EMP008",
      designation: "Web Developer",
      bloodGroup: "O+",
      image: "https://randomuser.me/api/portraits/women/4.jpg"
    },
    {
      id: 9,
      name: "Aditya Joshi",
      employeeId: "EMP009",
      designation: "Java Developer",
      bloodGroup: "AB-",
      image: "https://randomuser.me/api/portraits/men/5.jpg"
    },
    {
      id: 10,
      name: "Kavya Mehta",
      employeeId: "EMP010",
      designation: "HR Executive",
      bloodGroup: "A+",
      image: "https://randomuser.me/api/portraits/women/5.jpg"
    },
    {
      id: 11,
      name: "Karan Malhotra",
      employeeId: "EMP011",
      designation: "DevOps Engineer",
      bloodGroup: "B+",
      image: "https://randomuser.me/api/portraits/men/6.jpg"
    },
    {
      id: 12,
      name: "Pooja Yadav",
      employeeId: "EMP012",
      designation: "Business Analyst",
      bloodGroup: "O-",
      image: "https://randomuser.me/api/portraits/women/6.jpg"
    },
    {
      id: 13,
      name: "Arjun Thakur",
      employeeId: "EMP013",
      designation: "Full Stack Developer",
      bloodGroup: "A+",
      image: "https://randomuser.me/api/portraits/men/7.jpg"
    },
    {
      id: 14,
      name: "Simran Kaur",
      employeeId: "EMP014",
      designation: "Graphic Designer",
      bloodGroup: "B-",
      image: "https://randomuser.me/api/portraits/women/7.jpg"
    },
    {
      id: 15,
      name: "Mohit Saini",
      employeeId: "EMP015",
      designation: "Database Administrator",
      bloodGroup: "AB+",
      image: "https://randomuser.me/api/portraits/men/8.jpg"
    },
    {
      id: 16,
      name: "Riya Kapoor",
      employeeId: "EMP016",
      designation: "Software Tester",
      bloodGroup: "O+",
      image: "https://randomuser.me/api/portraits/women/8.jpg"
    },
    {
      id: 17,
      name: "Deepak Sharma",
      employeeId: "EMP017",
      designation: "Cloud Engineer",
      bloodGroup: "A-",
      image: "https://randomuser.me/api/portraits/men/9.jpg"
    },
    {
      id: 18,
      name: "Ishita Jain",
      employeeId: "EMP018",
      designation: "Marketing Manager",
      bloodGroup: "B+",
      image: "https://randomuser.me/api/portraits/women/9.jpg"
    },
    {
      id: 19,
      name: "Sahil Verma",
      employeeId: "EMP019",
      designation: "Cyber Security Analyst",
      bloodGroup: "O+",
      image: "https://randomuser.me/api/portraits/men/10.jpg"
    },
    {
      id: 20,
      name: "Tanya Roy",
      employeeId: "EMP020",
      designation: "Product Designer",
      bloodGroup: "AB-",
      image: "https://randomuser.me/api/portraits/women/10.jpg"
    }
  ])


  return (
    <div className='cards min-h-screen w-full bg-white flex gap-2.5 flex-wrap'>

      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route
          path='/card'
          element={<EmployeeCard employees={employees} />}
        />
      </Routes>

    </div>
  )
}

export default App
