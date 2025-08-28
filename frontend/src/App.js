import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link, NavLink } from 'react-router-dom';
import StudentComponent from './components/StudentComponent';
import InstructorComponent from './components/InstructorComponent';
import CourseComponent from './components/CourseComponent';
import EnrollmentComponent from './components/EnrollmentComponent';
import { FaGraduationCap } from 'react-icons/fa';

const WelcomeComponent = () => (
    <div className="welcome-container">
        <FaGraduationCap size={100} className="mb-4 text-primary" />
        <h1>Welcome to the Course Management System</h1>
        <p className="lead">Manage students, instructors, courses, and enrollments with ease.</p>
    </div>
);

function App() {
  return (
    <Router>
      <div>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/"><FaGraduationCap /> CourseSys</Link>
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <NavLink className="nav-link" to="/students">Students</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/instructors">Instructors</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/courses">Courses</NavLink>
                </li>
                 <li className="nav-item">
                  <NavLink className="nav-link" to="/enrollments">Enrollments</NavLink>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <div className="container mt-4">
          <Routes>
            <Route path="/students" element={<StudentComponent />} />
            <Route path="/instructors" element={<InstructorComponent />} />
            <Route path="/courses" element={<CourseComponent />} />
            <Route path="/enrollments" element={<EnrollmentComponent />} />
            <Route path="/" element={<WelcomeComponent />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;