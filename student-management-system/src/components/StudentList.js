import React from "react";
import "../styles/StudentList.css";

function StudentList() {
  const students = [
    { id: 1, name: "Aarav Sharma", studentId: "STU001", grade: "10-A" },
    { id: 2, name: "Priya Singh", studentId: "STU002", grade: "9-B" },
    { id: 3, name: "Rahul Verma", studentId: "STU003", grade: "11-C" },
    { id: 4, name: "Anita Rao", studentId: "STU004", grade: "12-A" },
  ];

  return (
    <section className="student-list-section" id="students">
      <div className="container">
        <h2 className="section-title">Student List</h2>
        <table className="student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Student ID</th>
              <th>Class / Grade</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.studentId}</td>
                <td>{student.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default StudentList;
    