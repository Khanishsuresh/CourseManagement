import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/api/students";

const StudentService = {
    getAllStudents: () => {
        return axios.get(API_BASE_URL);
    },
    createStudent: (student) => {
        return axios.post(API_BASE_URL, student);
    },
    getStudentById: (studentId) => {
        return axios.get(API_BASE_URL + '/' + studentId);
    },
    updateStudent: (studentId, student) => {
        return axios.put(API_BASE_URL + '/' + studentId, student);
    },
    deleteStudent: (studentId) => {
        return axios.delete(API_BASE_URL + '/' + studentId);
    }
};

export default StudentService;