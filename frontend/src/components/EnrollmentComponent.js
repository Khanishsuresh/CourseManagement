import React, { useState, useEffect } from 'react';
import EnrollmentService from '../services/EnrollmentService';
import StudentService from '../services/StudentService';
import CourseService from '../services/CourseService';
import { FaUserCheck, FaTrash } from 'react-icons/fa';

const EnrollmentComponent = () => {
    const [enrollments, setEnrollments] = useState([]);
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [selectedStudentId, setSelectedStudentId] = useState('');
    const [selectedCourseId, setSelectedCourseId] = useState('');

    useEffect(() => {
        EnrollmentService.getAllEnrollments().then(res => setEnrollments(res.data));
        StudentService.getAllStudents().then(res => setStudents(res.data));
        CourseService.getAllCourses().then(res => setCourses(res.data));
    }, []);

    const enrollStudent = (e) => {
        e.preventDefault();
        const student = students.find(s => s.id === parseInt(selectedStudentId));
        const course = courses.find(c => c.id === parseInt(selectedCourseId));
        const enrollment = { student, course };
        EnrollmentService.enrollStudent(enrollment).then(res => {
            setEnrollments([...enrollments, res.data]);
            setSelectedStudentId('');
            setSelectedCourseId('');
        });
    };

    const deleteEnrollment = (id) => {
        EnrollmentService.deleteEnrollment(id).then(() => {
            setEnrollments(enrollments.filter(enroll => enroll.id !== id));
        });
    };

    return (
        <div className="container-fluid">
            <h2 className="text-center mb-4">Manage Enrollments</h2>
            <div className="row">
                <div className="col-md-4">
                    <div className="card shadow-sm">
                        <div className="card-header"><FaUserCheck /> Enroll Student</div>
                        <div className="card-body">
                            <form onSubmit={enrollStudent}>
                                <div className="form-group mb-3">
                                    <select className="form-select" value={selectedStudentId} onChange={(e) => setSelectedStudentId(e.target.value)} required>
                                        <option value="">-- Select Student --</option>
                                        {students.map(s => (
                                            <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group mb-3">
                                    <select className="form-select" value={selectedCourseId} onChange={(e) => setSelectedCourseId(e.target.value)} required>
                                        <option value="">-- Select Course --</option>
                                        {courses.map(c => (
                                            <option key={c.id} value={c.id}>{c.title}</option>
                                        ))}
                                    </select>
                                </div>
                                <button className="btn btn-primary w-100" type="submit">Enroll Student</button>
                            </form>
                        </div>
                    </div>
                </div>
                <div className="col-md-8">
                     <div className="card shadow-sm">
                        <div className="card-body">
                            <table className="table table-hover">
                                <thead className="table-dark">
                                    <tr>
                                        <th>Student</th>
                                        <th>Course</th>
                                        <th>Enrollment Date</th>
                                        <th className="text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {enrollments.map(enroll =>
                                        <tr key={enroll.id}>
                                            <td>{enroll.student ? `${enroll.student.firstName} ${enroll.student.lastName}` : 'N/A'}</td>
                                            <td>{enroll.course ? enroll.course.title : 'N/A'}</td>
                                            <td>{new Date(enroll.enrollmentTime).toLocaleDateString()}</td>
                                            <td className="text-center">
                                                <button className="btn btn-sm btn-danger" onClick={() => deleteEnrollment(enroll.id)}><FaTrash /></button>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EnrollmentComponent;