import React, { useState } from 'react'

export const StdMang = () => {
// make this using props...
    const [isClicked, setisClicked] = useState(false);
    const [isSubmit, setisSubmit] = useState(false);
    const [studentName, setStudentName] = useState("");
    const [students, setStudent] = useState([]);

    const submitStudent = () => {
        const name = studentName.trim();
        if (name) {
            setStudent((currentStudents) => [...currentStudents, name]);
            setStudentName("");
        }
        setisSubmit(true);
    };

    const deleteStudent = (index) => {
        setStudent((currentStudents) =>
            currentStudents.filter((_, studentIndex) => studentIndex !== index)
        );
    };


  return (
    <div style={{textAlign : 'center'}}>
        <h1>Student Management</h1>
        <br /><br />
        <button onClick={() => setisClicked(true)}>Add Student</button>
        <br /><br />
        {
            isClicked && <div>
                <label>Enter the Student Name : <span> </span> </label>
                <input
                    type='text'
                    value={studentName}
                    onChange={(event) => setStudentName(event.target.value)}
                />
                <button onClick={submitStudent}>SUBMIT</button>
            </div>
        }
        <br /><br />
        {
            isSubmit && <div>
                {students.map((student, index) => (
                    <div key={index}>
                        <h2>{student}</h2>
                        <button>Edit</button>
                        <button onClick={() => deleteStudent(index)}>Delete</button>
                    </div>
                ))}
            </div>
        }


    </div>
  )
}
