import React, { useState, useEffect } from 'react';
import CourseService from '../services/CourseService';
import InstructorService from '../services/InstructorService';
import { FaBook, FaTrash, FaEdit } from 'react-icons/fa';

const CourseComponent = () => {
    const [courses, setCourses] = useState([]);
    const [instructors, setInstructors] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [selectedInstructorId, setSelectedInstructorId] = useState('');

    useEffect(() => {
        CourseService.getAllCourses().then(res => setCourses(res.data));
        InstructorService.getAllInstructors().then(res => setInstructors(res.data));
    }, []);

    const createCourse = (e) => {
        e.preventDefault();
        const instructor = instructors.find(inst => inst.id === parseInt(selectedInstructorId));
        const course = { title, description, instructor };
        CourseService.createCourse(course).then(res => {
            const newCourse = { ...res.data, instructor: instructor };
            setCourses([...courses, newCourse]);
            setTitle('');
            setDescription('');
            setSelectedInstructorId('');
        });
    };

    const deleteCourse = (id) => {
        CourseService.deleteCourse(id).then(() => {
            setCourses(courses.filter(course => course.id !== id));
        });
    };

    return (
        <div className="container-fluid">
            <h2 className="text-center mb-4">Manage Courses</h2>
            <div className="row">
                <div className="col-md-4">
                    <div className="card shadow-sm">
                        <div className="card-header"><FaBook /> Add New Course</div>
                        <div className="card-body">
                            <form onSubmit={createCourse}>
                                <div className="form-group mb-3">
                                    <input placeholder="Course Title" className="form-control"
                                        value={title} onChange={(e) => setTitle(e.target.value)} required />
                                </div>
                                <div className="form-group mb-3">
                                    <textarea placeholder="Course Description" className="form-control"
                                        value={description} onChange={(e) => setDescription(e.target.value)} required />
                                </div>
                                <div className="form-group mb-3">
                                    <select className="form-select" value={selectedInstructorId} onChange={(e) => setSelectedInstructorId(e.target.value)} required>
                                        <option value="">-- Assign Instructor --</option>
                                        {instructors.map(inst => (
                                            <option key={inst.id} value={inst.id}>
                                                {inst.firstName} {inst.lastName}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <button className="btn btn-primary w-100" type="submit">Add Course</button>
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
                                                <button className="btn btn-sm btn-info"><FaEdit /></button>
                                                <button className="btn btn-sm btn-danger" onClick={() => deleteCourse(course.id)}><FaTrash /></button>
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

export default CourseComponent;