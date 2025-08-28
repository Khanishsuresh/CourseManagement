import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/api/instructors";

const InstructorService = {
    getAllInstructors: () => axios.get(API_BASE_URL),
    createInstructor: (instructor) => axios.post(API_BASE_URL, instructor),
    getInstructorById: (id) => axios.get(`${API_BASE_URL}/${id}`),
    updateInstructor: (id, instructor) => axios.put(`${API_BASE_URL}/${id}`, instructor),
    deleteInstructor: (id) => axios.delete(`${API_BASE_URL}/${id}`)
};

export default InstructorService;