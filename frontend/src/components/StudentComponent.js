import React, { useState, useEffect } from 'react';
import StudentService from '../services/StudentService';
import { FaUserPlus, FaTrash, FaEdit } from 'react-icons/fa';
import { Modal, Button, Form } from 'react-bootstrap';

const StudentComponent = () => {
    const [students, setStudents] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [currentStudent, setCurrentStudent] = useState({ id: null, firstName: '', lastName: '', email: '' });
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        StudentService.getAllStudents().then(res => setStudents(res.data));
    }, []);

    const handleClose = () => {
        setShowModal(false);
        setIsEditing(false);
        setCurrentStudent({ id: null, firstName: '', lastName: '', email: '' });
    };

    const handleShow = (student) => {
        if (student) {
            setIsEditing(true);
            setCurrentStudent(student);
        } else {
            setIsEditing(false);
            setCurrentStudent({ id: null, firstName: '', lastName: '', email: '' });
        }
        setShowModal(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCurrentStudent({ ...currentStudent, [name]: value });
    };

    const handleSubmit = () => {
        if (isEditing) {
            StudentService.updateStudent(currentStudent.id, currentStudent).then(res => {
                setStudents(students.map(s => (s.id === currentStudent.id ? res.data : s)));
                handleClose();
            });
        } else {
            StudentService.createStudent(currentStudent).then(res => {
                setStudents([...students, res.data]);
                handleClose();
            });
        }
    };

    const deleteStudent = (id) => {
        StudentService.deleteStudent(id).then(() => {
            setStudents(students.filter(student => student.id !== id));
        });
    };

    return (
        <div className="container-fluid">
            <h2 className="text-center mb-4">Manage Students</h2>
            <Button variant="primary" onClick={() => handleShow(null)} className="mb-3 shadow-sm">
                <FaUserPlus /> Add New Student
            </Button>

            <div className="card shadow-sm">
                <div className="card-body">
                    <table className="table table-hover">
                        <thead className="table-dark">
                            <tr>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Email</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map(student =>
                                <tr key={student.id}>
                                    <td>{student.firstName}</td>
                                    <td>{student.lastName}</td>
                                    <td>{student.email}</td>
                                    <td className="action-buttons">
                                        <button className="btn btn-sm btn-info" onClick={() => handleShow(student)}><FaEdit /></button>
                                        <button className="btn btn-sm btn-danger" onClick={() => deleteStudent(student.id)}><FaTrash /></button>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal show={showModal} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>{isEditing ? 'Edit Student' : 'Add New Student'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>First Name</Form.Label>
                            <Form.Control type="text" name="firstName" value={currentStudent.firstName} onChange={handleInputChange} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Last Name</Form.Label>
                            <Form.Control type="text" name="lastName" value={currentStudent.lastName} onChange={handleInputChange} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control type="email" name="email" value={currentStudent.email} onChange={handleInputChange} required />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>Close</Button>
                    <Button variant="primary" onClick={handleSubmit}>{isEditing ? 'Save Changes' : 'Add Student'}</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default StudentComponent;