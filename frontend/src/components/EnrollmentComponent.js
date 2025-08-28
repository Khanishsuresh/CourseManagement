import React, { useState, useEffect } from 'react';
import EnrollmentService from '../services/EnrollmentService';
import StudentService from '../services/StudentService';
import CourseService from '../services/CourseService';
import { FaUserCheck } from 'react-icons/fa';
import { Modal, Button, Form } from 'react-bootstrap';

const EnrollmentComponent = () => {
    const [enrollments, setEnrollments] = useState([]);
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [currentEnrollment, setCurrentEnrollment] = useState({ id: null, student: { id: '' }, course: { id: '' } });

    useEffect(() => {
        loadEnrollments();
        StudentService.getAllStudents().then(res => setStudents(res.data));
        CourseService.getAllCourses().then(res => setCourses(res.data));
    }, []);

    const loadEnrollments = () => {
        EnrollmentService.getAllEnrollments().then(res => setEnrollments(res.data));
    };

    const handleClose = () => {
        setShowModal(false);
        setCurrentEnrollment({ id: null, student: { id: '' }, course: { id: '' } });
    };

    const handleShow = () => {
        // This modal is now only for adding new enrollments
        setCurrentEnrollment({ id: null, student: { id: '' }, course: { id: '' } });
        setShowModal(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (name === "studentId") {
            setCurrentEnrollment({ ...currentEnrollment, student: { id: value } });
        } else if (name === "courseId") {
            setCurrentEnrollment({ ...currentEnrollment, course: { id: value } });
        }
    };

    const handleSubmit = () => {
        const selectedStudent = students.find(s => s.id === parseInt(currentEnrollment.student.id));
        const selectedCourse = courses.find(c => c.id === parseInt(currentEnrollment.course.id));
        const enrollmentData = { ...currentEnrollment, student: selectedStudent, course: selectedCourse };

        EnrollmentService.enrollStudent(enrollmentData).then(() => {
            loadEnrollments();
            handleClose();
        });
    };

    return (
        <div className="container-fluid">
            <h2 className="text-center mb-4">Manage Enrollments</h2>
            <Button variant="primary" onClick={handleShow} className="mb-3 shadow-sm">
                <FaUserCheck /> Add New Enrollment
            </Button>

            <div className="card shadow-sm">
                <div className="card-body">
                    <table className="table table-hover">
                        <thead className="table-dark">
                            <tr>
                                <th>Student</th>
                                <th>Course</th>
                                <th>Enrollment Date</th>
                                {/* Actions column header is removed */}
                            </tr>
                        </thead>
                        <tbody>
                            {enrollments.map(enroll =>
                                <tr key={enroll.id}>
                                    <td>{enroll.student ? `${enroll.student.firstName} ${enroll.student.lastName}` : 'N/A'}</td>
                                    <td>{enroll.course ? enroll.course.title : 'N/A'}</td>
                                    <td>{new Date(enroll.enrollmentTime).toLocaleDateString()}</td>
                                    {/* Actions data cell is removed */}
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal show={showModal} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Add New Enrollment</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Student</Form.Label>
                            <Form.Select name="studentId" value={currentEnrollment.student?.id || ''} onChange={handleInputChange} required>
                                <option value="">-- Select Student --</option>
                                {students.map(s => (
                                    <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Course</Form.Label>
                            <Form.Select name="courseId" value={currentEnrollment.course?.id || ''} onChange={handleInputChange} required>
                                <option value="">-- Select Course --</option>
                                {courses.map(c => (
                                    <option key={c.id} value={c.id}>{c.title}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>Close</Button>
                    <Button variant="primary" onClick={handleSubmit}>Enroll Student</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default EnrollmentComponent;