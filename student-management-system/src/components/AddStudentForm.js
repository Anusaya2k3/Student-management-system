import React from "react";
import "../styles/AddStudentForm.css";

function AddStudentForm() {
  return (
    <section className="add-student-section" id="add-student">
      <div className="container">
        <h2 className="section-title">Add New Student</h2>
        <form className="student-form">
          <div className="form-field">
            <label htmlFor="studentName">Student Name</label>
            <input
              type="text"
              id="studentName"
              name="studentName"
              placeholder="Enter full name"
            />
          </div>

          <div className="form-field">
            <label htmlFor="studentId">Student ID</label>
            <input
              type="text"
            
              id="studentId"
              name="studentId"
              placeholder="e.g. STU005"
            />
          </div>

          <div className="form-field">
            <label htmlFor="grade">Class / Grade</label>
            <select id="grade" name="grade">
              <option value="">Select class/grade</option>
              <option value="9-A">9-A</option>
              <option value="9-B">9-B</option>
              <option value="10-A">10-A</option>
              <option value="10-B">10-B</option>
              <option value="11-A">11-A</option>
              <option value="12-A">12-A</option>
            </select>
          </div>

          <button type="submit" className="form-button">
            Save
          </button>
        </form>
      </div>
    </section>
  );
}

export default AddStudentForm;
