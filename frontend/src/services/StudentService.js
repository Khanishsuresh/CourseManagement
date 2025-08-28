import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/api/students";

const StudentService = {
    getAllStudents: () => axios.get(API_BASE_URL),
    createStudent: (student) => axios.post(API_BASE_URL, student),
    getStudentById: (studentId) => axios.get(`${API_BASE_URL}/${studentId}`),
    updateStudent: (studentId, student) => axios.put(`${API_BASE_URL}/${studentId}`, student),
    deleteStudent: (studentId) => axios.delete(`${API_BASE_URL}/${studentId}`)
};

export default StudentService;