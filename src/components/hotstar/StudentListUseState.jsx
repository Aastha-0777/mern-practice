import React, { useState } from 'react'

export const StudentListUseState = () => {

    const [students, setStudents] = useState([
    { id: 12, name: "amit", age: 29 },
  { id: 7, name: "neha", age: 22 },
  { id: 19, age: 26 },
  { id: 6, name: "kiran", age: 31 },
  { id: 15, name: "priya", age: 24 },
  { id: 9, name: "rohan", age: 20 },
  { id: 20, name: "sneha", age: 27 },
  { id: 8, name: "vivek", age: 23 },
  { id: 14, name: "anjali", age : 67 },
  { id: 11, name: "suresh", age: 35 },
  { id: 18, name: "meera", age: 21 },
  { id: 10, name: "harsh", age: 28 },
  { id: 16, name: "pooja", age: 25 },
  { id: 13, name: "nikhil", age: 30 },
  { id: 17, name: "divya", age: 19 }
  ]);

  const deleteStudent = (id) => {
        setStudents(students.filter((stu) => id !== stu.id));
  }

  const sortOnAge = () => {
    const stud = students.sort((a , b) => a.age - b.age)    
    setStudents(stud);
  }

  return (
    <div style={{textAlign : 'center'}}>
        <h1>Student List Use State</h1>
        <button onClick={sortOnAge} className='btn btn-success'>Sort on Age</button>
        <br></br>
        <br></br>
        <h2>{students.length === 0 && "No Records Found"}</h2>
        <br />

        <table className='table table-dark'>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NAME</th>
                    <th>AGE</th>
                    <th>ACTION</th>
                </tr>
            </thead>
            <tbody>
                {
                    students.map((stu) => {
                        return <tr>
                            <td>{stu.id}</td>
                            <td>{stu.name?.toUpperCase()}</td>
                            <td>{stu.age}</td>
                            <td><button onClick={() => {deleteStudent(stu.id)}} className='btn btn-danger'>Delete</button></td>
                        </tr>
                    })
                }
            </tbody>
        </table>

    </div>
  )
}
