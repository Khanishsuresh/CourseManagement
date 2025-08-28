import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/api/instructors";

const InstructorService = {
    getAllInstructors: () => {
        return axios.get(API_BASE_URL);
    },
    createInstructor: (instructor) => {
        return axios.post(API_BASE_URL, instructor);
    },
    getInstructorById: (id) => {
        return axios.get(API_BASE_URL + '/' + id);
    },
    updateInstructor: (id, instructor) => {
        return axios.put(API_BASE_URL + '/' + id, instructor);
    },
    deleteInstructor: (id) => {
        return axios.delete(API_BASE_URL + '/' + id);
    }
};

export default InstructorService;