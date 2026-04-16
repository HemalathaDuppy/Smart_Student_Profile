import React from 'react';
import './StudentProfile.css';

const StudentProfile = ({ student, onEdit }) => {
  return (
    <div className="profile-container">
      <div className="profile-header">
        <img src={student.profileImage} alt={student.name} className="profile-image" />
        <div className="profile-info">
          <h1>{student.name}</h1>
          <p className="student-id">ID: {student.studentId}</p>
        </div>
        <button className="edit-btn" onClick={onEdit}>
          ✎ Edit
        </button>
      </div>

      <div className="profile-details">
        <div className="detail-row">
          <div className="detail-item">
            <label>Email:</label>
            <p>{student.email}</p>
          </div>
          <div className="detail-item">
            <label>Phone:</label>
            <p>{student.phone}</p>
          </div>
        </div>

        <div className="detail-row">
          <div className="detail-item">
            <label>Major:</label>
            <p>{student.major}</p>
          </div>
          <div className="detail-item">
            <label>Year of Study:</label>
            <p>{student.yearOfStudy}</p>
          </div>
        </div>

        <div className="detail-row">
          <div className="detail-item">
            <label>GPA:</label>
            <p>{student.gpa}</p>
          </div>
          <div className="detail-item">
            <label>Date of Birth:</label>
            <p>{student.dateOfBirth}</p>
          </div>
        </div>

        <div className="detail-row">
          <div className="detail-item full-width">
            <label>Address:</label>
            <p>{student.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
