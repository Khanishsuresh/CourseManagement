import React, { useState, useEffect } from 'react';
import InstructorService from '../services/InstructorService';
import { FaUserTie, FaTrash, FaEdit } from 'react-icons/fa';

const InstructorComponent = () => {
    const [instructors, setInstructors] = useState([]);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');

    useEffect(() => {
        InstructorService.getAllInstructors().then(res => {
            setInstructors(res.data);
        });
    }, []);

    const createInstructor = (e) => {
        e.preventDefault();
        const instructor = { firstName, lastName, email };
        InstructorService.createInstructor(instructor).then(res => {
            setInstructors([...instructors, res.data]);
            setFirstName('');
            setLastName('');
            setEmail('');
        });
    };

    const deleteInstructor = (id) => {
        InstructorService.deleteInstructor(id).then(() => {
            setInstructors(instructors.filter(instructor => instructor.id !== id));
        });
    };

    return (
        <div className="container-fluid">
            <h2 className="text-center mb-4">Manage Instructors</h2>
            <div className="row">
                <div className="col-md-4">
                    <div className="card shadow-sm">
                        <div className="card-header">
                            <FaUserTie /> Add New Instructor
                        </div>
                        <div className="card-body">
                            <form onSubmit={createInstructor}>
                                <div className="form-group mb-3">
                                    <input placeholder="First Name" className="form-control"
                                        value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                                </div>
                                <div className="form-group mb-3">
                                    <input placeholder="Last Name" className="form-control"
                                        value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                                </div>
                                <div className="form-group mb-3">
                                    <input placeholder="Email Address" type="email" className="form-control"
                                        value={email} onChange={(e) => setEmail(e.target.value)} required />
                                </div>
                                <button className="btn btn-primary w-100" type="submit">Add Instructor</button>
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
                                                <button className="btn btn-sm btn-info"><FaEdit /></button>
                                                <button className="btn btn-sm btn-danger" onClick={() => deleteInstructor(instructor.id)}><FaTrash /></button>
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

export default InstructorComponent;