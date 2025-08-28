import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/api/enrollments";

const EnrollmentService = {
    getAllEnrollments: () => {
        return axios.get(API_BASE_URL);
    },
    enrollStudent: (enrollment) => {
        return axios.post(API_BASE_URL, enrollment);
    },
    deleteEnrollment: (id) => {
        return axios.delete(API_BASE_URL + '/' + id);
    }
};

export default EnrollmentService;