import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/api/enrollments";

const EnrollmentService = {
    getAllEnrollments: () => axios.get(API_BASE_URL),
    enrollStudent: (enrollment) => axios.post(API_BASE_URL, enrollment),
    // Add the update and delete methods
    updateEnrollment: (id, enrollment) => axios.put(`${API_BASE_URL}/${id}`, enrollment),
    deleteEnrollment: (id) => axios.delete(`${API_BASE_URL}/${id}`)
};

export default EnrollmentService;