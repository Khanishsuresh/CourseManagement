import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/api/courses";

const CourseService = {
    getAllCourses: () => {
        return axios.get(API_BASE_URL);
    },
    createCourse: (course) => {
        return axios.post(API_BASE_URL, course);
    },
    getCourseById: (id) => {
        return axios.get(API_BASE_URL + '/' + id);
    },
    updateCourse: (id, course) => {
        return axios.put(API_BASE_URL + '/' + id, course);
    },
    deleteCourse: (id) => {
        return axios.delete(API_BASE_URL + '/' + id);
    }
};

export default CourseService;