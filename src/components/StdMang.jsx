import { useState } from 'react'

const StudentRow = ({ student, onEdit, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(student.name);

    const saveEdit = (event) => {
        event.preventDefault();
        const name = editName.trim();

        if (name) {
            onEdit(student.id, name);
            setIsEditing(false);
        }
    };

    const cancelEdit = () => {
        setEditName(student.name);
        setIsEditing(false);
    };

    return (
        <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
            {isEditing ? (
                <form className="d-flex gap-2" onSubmit={saveEdit}>
                    <input
                        className="form-control"
                        type="text"
                        value={editName}
                        onChange={(event) => setEditName(event.target.value)}
                        aria-label="Edit student name"
                        autoFocus
                    />
                    <button className="btn btn-success" type="submit">Save</button>
                    <button className="btn btn-secondary" type="button" onClick={cancelEdit}>Cancel</button>
                </form>
            ) : (
                <>
                    <h2 className="fs-5 mb-0">{student.name}</h2>
                    <button className="btn btn-warning" type="button" onClick={() => setIsEditing(true)}>Edit</button>
                    <button className="btn btn-danger" type="button" onClick={() => onDelete(student.id)}>Delete</button>
                </>
            )}
        </div>
    );
};

export const StdMang = () => {
    const [isAddFormVisible, setIsAddFormVisible] = useState(false);
    const [studentName, setStudentName] = useState("");
    const [students, setStudents] = useState([]);

    const submitStudent = (event) => {
        event.preventDefault();
        const name = studentName.trim();

        if (name) {
            setStudents((currentStudents) => [
                ...currentStudents,
                { id: crypto.randomUUID(), name }
            ]);
            setStudentName("");
            setIsAddFormVisible(false);
        }
    };

    const editStudent = (id, name) => {
        setStudents((currentStudents) =>
            currentStudents.map((student) =>
                student.id === id ? { ...student, name } : student
            )
        );
    };

    const deleteStudent = (id) => {
        setStudents((currentStudents) =>
            currentStudents.filter((student) => student.id !== id)
        );
    };

    return (
        <div className="text-center">
            <h1>Student Management</h1>
            <br />
            <button
                className="btn btn-primary"
                type="button"
                onClick={() => setIsAddFormVisible((isVisible) => !isVisible)}
            >
                {isAddFormVisible ? "Close" : "Add Student"}
            </button>
            <br /><br />

            {isAddFormVisible && (
                <form className="d-flex justify-content-center align-items-center gap-2" onSubmit={submitStudent}>
                    <label htmlFor="student-name">Student Name:</label>
                    <input
                        id="student-name"
                        className="form-control w-auto"
                        type="text"
                        value={studentName}
                        onChange={(event) => setStudentName(event.target.value)}
                        placeholder="Enter student name"
                        autoFocus
                    />
                    <button className="btn btn-primary" type="submit" disabled={!studentName.trim()}>
                        Submit
                    </button>
                </form>
            )}

            <br />
            {students.length === 0 ? (
                <p>No students added.</p>
            ) : (
                students.map((student) => (
                    <StudentRow
                        key={student.id}
                        student={student}
                        onEdit={editStudent}
                        onDelete={deleteStudent}
                    />
                ))
            )}
        </div>
    );
};
