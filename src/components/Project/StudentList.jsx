import React, { useState } from "react";
import "./Header.css";

const students = [
    "Alice Johnson",
    "Bob Smith",
    "Charlie Brown",
    "Diana White",
    "Ethan Williams"
];

const EnrolledStudents = () => {
    const [show, setShow] = useState(false);

    const toggleShow = () => setShow(prev => !prev);

    return (
        <div className="students-container">
            <h1 className="students-heading">Enrolled Students</h1>
            <p className="students-subtext">
                Click the button to show or hide the list (useState toggle).
            </p>

            <button className="students-btn" onClick={toggleShow}>
                {show ? "Hide Students" : "Show Students"}
            </button>

            {show && (
                <ul className="students-list">
                    {students.map((student, index) => (
                        <li key={index}>{student}</li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default EnrolledStudents;