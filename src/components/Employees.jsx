import React, { useState } from 'react'
import { EmployeeList } from './EmployeeList'

export const Employees = () => {
  
    const title = 'Employee Management'
    const year = 1967
    const emp = [
  {
    "id": 1,
    "name": "Aarav Patel",
    "role": "Software Developer",
    "department": "Engineering"
  },
  {
    "id": 2,
    "name": "Priya Sharma",
    "role": "HR Manager",
    "department": "HR"
  },
  {
    "id": 3,
    "name": "Rohan Desai",
    "role": "Content Strategist",
    "department": "Marketing"
  }
]
    const randomArray = [42, "hello", true, 3.14, null, ["a", "b"], { key: "value" }];
    const [company, setcompany] = useState("Tesla");
    const testFun = () => {
        alert('Test Function Called, Passed From Employee to Employee List...')
    }

  return (
    <div style={{textAlign : 'center'}}>
        <h1>Employees</h1>
        <br /><br />
        <EmployeeList 
            title = {title}
            year = {year}
            emp = {emp}
            array = {randomArray} 
            fun = {testFun}   
            company = {company}
            setCompany = {setcompany}
        ></EmployeeList>
    </div>
  )
}
