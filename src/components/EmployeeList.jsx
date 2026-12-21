import React from 'react'

export const EmployeeList = (props) => {
  return (
    <div style={{textAlign : 'center'}}>
        <h2>Employee List</h2>
        <br />
        <h3>Title : {props.title}</h3>
        <h3>Year : {props.year}</h3>
        <h3>1st Employee Name : {props.emp[0].name}</h3>
        <h3>1st Employee Role : {props.emp[0].role}</h3>
        <h3>Element from array : {props.array[5]}</h3>
        <h3>Use State Company : {props.company}</h3>
        <br />
        <button className='btn btn-warning' onClick={() => {props.setCompany("Nvidia")}}>Change Company</button>
        <br /><br />
        <button className='btn btn-info' onClick={() => {props.fun()}}>Test Funtion</button>
    </div>
  )
}
