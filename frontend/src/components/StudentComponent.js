import React, { useState, useEffect } from 'react';
import StudentService from '../services/StudentService';
import { FaUserPlus, FaTrash, FaEdit } from 'react-icons/fa';

const StudentComponent = () => {
    const [students, setStudents] = useState([]);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');

    useEffect(() => {
        StudentService.getAllStudents().then(res => setStudents(res.data));
    }, []);

    const createStudent = (e) => {
        e.preventDefault();
        const student = { firstName, lastName, email };
        StudentService.createStudent(student).then(res => {
            setStudents([...students, res.data]);
            setFirstName('');
            setLastName('');
            setEmail('');
        });
    };

    const deleteStudent = (id) => {
        StudentService.deleteStudent(id).then(() => {
            setStudents(students.filter(student => student.id !== id));
        });
    };

    return (
        <div className="container-fluid">
            <h2 className="text-center mb-4">Manage Students</h2>
            <div className="row">
                <div className="col-md-4">
                    <div className="card shadow-sm">
                        <div className="card-header">
                           <FaUserPlus /> Add New Student
                        </div>
                        <div className="card-body">
                            <form onSubmit={createStudent}>
                                <div className="form-group mb-3">
                                    <input placeholder="First Name" className="form-control"
                                        value={firstName} onChange={(e) => setFirstName(e.target.value)} required/>
                                </div>
                                <div className="form-group mb-3">
                                    <input placeholder="Last Name" className="form-control"
                                        value={lastName} onChange={(e) => setLastName(e.target.value)} required/>
                                </div>
                                <div className="form-group mb-3">
                                    <input placeholder="Email Address" type="email" className="form-control"
                                        value={email} onChange={(e) => setEmail(e.target.value)} required/>
                                </div>
                                <button className="btn btn-primary w-100" type="submit">Add Student</button>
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
                                    {students.map(student =>
                                        <tr key={student.id}>
                                            <td>{student.firstName}</td>
                                            <td>{student.lastName}</td>
                                            <td>{student.email}</td>
                                            <td className="action-buttons">
                                                <button className="btn btn-sm btn-info"><FaEdit /></button>
                                                <button className="btn btn-sm btn-danger" onClick={() => deleteStudent(student.id)}><FaTrash /></button>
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

export default StudentComponent;