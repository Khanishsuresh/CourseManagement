import React, { useState, useEffect } from 'react';
import InstructorService from '../services/InstructorService';
import { FaUserTie, FaTrash, FaEdit } from 'react-icons/fa';
import { Modal, Button, Form } from 'react-bootstrap';

const InstructorComponent = () => {
    const [instructors, setInstructors] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [currentInstructor, setCurrentInstructor] = useState({ id: null, firstName: '', lastName: '', email: '' });
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        InstructorService.getAllInstructors().then(res => setInstructors(res.data));
    }, []);

    const handleClose = () => {
        setShowModal(false);
        setIsEditing(false);
        setCurrentInstructor({ id: null, firstName: '', lastName: '', email: '' });
    };

    const handleShow = (instructor) => {
        if (instructor) {
            setIsEditing(true);
            setCurrentInstructor(instructor);
        } else {
            setIsEditing(false);
            setCurrentInstructor({ id: null, firstName: '', lastName: '', email: '' });
        }
        setShowModal(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCurrentInstructor({ ...currentInstructor, [name]: value });
    };

    const handleSubmit = () => {
        if (isEditing) {
            InstructorService.updateInstructor(currentInstructor.id, currentInstructor).then(res => {
                setInstructors(instructors.map(i => (i.id === currentInstructor.id ? res.data : i)));
                handleClose();
            });
        } else {
            InstructorService.createInstructor(currentInstructor).then(res => {
                setInstructors([...instructors, res.data]);
                handleClose();
            });
        }
    };

    const deleteInstructor = (id) => {
        InstructorService.deleteInstructor(id).then(() => {
            setInstructors(instructors.filter(instructor => instructor.id !== id));
        });
    };

    return (
        <div className="container-fluid">
            <h2 className="text-center mb-4">Manage Instructors</h2>
            <Button variant="primary" onClick={() => handleShow(null)} className="mb-3 shadow-sm">
                <FaUserTie /> Add New Instructor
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
                            {instructors.map(instructor =>
                                <tr key={instructor.id}>
                                    <td>{instructor.firstName}</td>
                                    <td>{instructor.lastName}</td>
                                    <td>{instructor.email}</td>
                                    <td className="action-buttons">
                                        <button className="btn btn-sm btn-info" onClick={() => handleShow(instructor)}><FaEdit /></button>
                                        <button className="btn btn-sm btn-danger" onClick={() => deleteInstructor(instructor.id)}><FaTrash /></button>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal show={showModal} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>{isEditing ? 'Edit Instructor' : 'Add New Instructor'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>First Name</Form.Label>
                            <Form.Control type="text" name="firstName" value={currentInstructor.firstName} onChange={handleInputChange} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Last Name</Form.Label>
                            <Form.Control type="text" name="lastName" value={currentInstructor.lastName} onChange={handleInputChange} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control type="email" name="email" value={currentInstructor.email} onChange={handleInputChange} required />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>Close</Button>
                    <Button variant="primary" onClick={handleSubmit}>{isEditing ? 'Save Changes' : 'Add Instructor'}</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default InstructorComponent;