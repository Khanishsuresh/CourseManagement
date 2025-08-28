import React, { useState, useEffect } from 'react';
import CourseService from '../services/CourseService';
import InstructorService from '../services/InstructorService';
import { FaBook, FaEdit } from 'react-icons/fa'; // FaTrash icon removed from imports
import { Modal, Button, Form } from 'react-bootstrap';

const CourseComponent = () => {
    const [courses, setCourses] = useState([]);
    const [instructors, setInstructors] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [currentCourse, setCurrentCourse] = useState({ id: null, title: '', description: '', instructor: { id: '' } });
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        loadCourses();
        InstructorService.getAllInstructors().then(res => setInstructors(res.data));
    }, []);

    const loadCourses = () => {
        CourseService.getAllCourses().then(res => setCourses(res.data));
    };

    const handleClose = () => {
        setShowModal(false);
        setIsEditing(false);
        setCurrentCourse({ id: null, title: '', description: '', instructor: { id: '' } });
    };

    const handleShow = (course) => {
        if (course) {
            setIsEditing(true);
            setCurrentCourse({ ...course, instructor: course.instructor ? course.instructor : { id: '' } });
        } else {
            setIsEditing(false);
            setCurrentCourse({ id: null, title: '', description: '', instructor: { id: '' } });
        }
        setShowModal(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (name === "instructorId") {
            setCurrentCourse({ ...currentCourse, instructor: { id: value } });
        } else {
            setCurrentCourse({ ...currentCourse, [name]: value });
        }
    };

    const handleSubmit = () => {
        const selectedInstructor = instructors.find(inst => inst.id === parseInt(currentCourse.instructor.id));
        const courseData = { ...currentCourse, instructor: selectedInstructor };

        if (isEditing) {
            CourseService.updateCourse(courseData.id, courseData).then(() => {
                loadCourses();
                handleClose();
            });
        } else {
            CourseService.createCourse(courseData).then(() => {
                loadCourses();
                handleClose();
            });
        }
    };

    // The deleteCourse function can be removed if no longer needed, but is safe to leave
    // const deleteCourse = (id) => {
    //     CourseService.deleteCourse(id).then(() => {
    //         setCourses(courses.filter(course => course.id !== id));
    //     });
    // };

    return (
        <div className="container-fluid">
            <h2 className="text-center mb-4">Manage Courses</h2>
            <Button variant="primary" onClick={() => handleShow(null)} className="mb-3 shadow-sm">
                <FaBook /> Add New Course
            </Button>

            <div className="card shadow-sm">
                <div className="card-body">
                    <table className="table table-hover">
                        <thead className="table-dark">
                            <tr>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Instructor</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {courses.map(course =>
                                <tr key={course.id}>
                                    <td>{course.title}</td>
                                    <td>{course.description}</td>
                                    <td>{course.instructor ? `${course.instructor.firstName} ${course.instructor.lastName}` : 'N/A'}</td>
                                    <td className="action-buttons">
                                        <button className="btn btn-sm btn-info" onClick={() => handleShow(course)}><FaEdit /></button>
                                        {/* Delete button is removed from here */}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal show={showModal} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>{isEditing ? 'Edit Course' : 'Add New Course'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Title</Form.Label>
                            <Form.Control type="text" name="title" value={currentCourse.title} onChange={handleInputChange} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control as="textarea" rows={3} name="description" value={currentCourse.description} onChange={handleInputChange} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Instructor</Form.Label>
                            <Form.Select name="instructorId" value={currentCourse.instructor?.id || ''} onChange={handleInputChange} required>
                                <option value="">-- Assign Instructor --</option>
                                {instructors.map(inst => (
                                    <option key={inst.id} value={inst.id}>
                                        {inst.firstName} {inst.lastName}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>Close</Button>
                    <Button variant="primary" onClick={handleSubmit}>{isEditing ? 'Save Changes' : 'Add Course'}</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default CourseComponent;