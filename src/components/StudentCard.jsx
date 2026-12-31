// 1. Student Information Card
// Create a Student component and pass the following props from App.jsx.
// . Name
// · Age
// . Course
// . City
// Display details of 3 different students.

export const StudentCard = ({studentList}) => {
  return (
    <div>
        {studentList.map((student) => (
      <div className="card" style={{height : '200px', width : '200px'}}>
        <h3>{student.name}</h3>
        <p>Age: {student.age}</p>
        <p>Course: {student.course}</p>
        <p>City: {student.city}</p>
      </div>
    ))}
    </div>
  )
}
