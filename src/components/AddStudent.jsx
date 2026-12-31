import { useState } from "react"
import { StudentCard } from "./StudentCard"

export const AddStudent = () => {
    const [name, setname] = useState("")
    const [age, setage] = useState("")
    const [course, setcourse] = useState("")
    const [city, setcity] = useState("")
    const [studentList, setstudentList] = useState([])

    const addCard = () => {
        // alert('card created...')
        setstudentList([...studentList, {
            name : name,
            age : age,
            course : course,
            city : city
        }])
    }

  return (
    <div style={{textAlign : 'center'}}>
        <h1>Add Students</h1>
        <br /><br />
        <label>Enter Student's Name : </label><span>&nbsp;&nbsp;</span>
        <input type="text" onChange={(event) => setname(event.target.value)}/>
        <br /><br />
        <label>Enter Student's Age : </label><span>&nbsp;&nbsp;</span>
        <input type="text" onChange={(event) => setage(event.target.value)}/>
        <br /><br />
        <label>Enter Student's Course : </label><span>&nbsp;&nbsp;</span>
        <input type="text" onChange={(event) => setcourse(event.target.value)}/>
        <br /><br />
        <label>Enter Student's City : </label><span>&nbsp;&nbsp;</span>
        <input type="text" onChange={(event) => setcity(event.target.value)}/>
        <br /><br />
        <button className="btn btn-primary" onClick={() => addCard()}>ADD</button>

        <br /><br />

        <StudentCard studentList={studentList}></StudentCard>

    </div>
  )
}
