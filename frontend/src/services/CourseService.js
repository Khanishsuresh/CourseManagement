import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/api/courses";

const CourseService = {
    getAllCourses: () => axios.get(API_BASE_URL),
    createCourse: (course) => axios.post(API_BASE_URL, course),
    getCourseById: (id) => axios.get(`${API_BASE_URL}/${id}`),
    updateCourse: (id, course) => axios.put(`${API_BASE_URL}/${id}`, course),
    deleteCourse: (id) => axios.delete(`${API_BASE_URL}/${id}`)
};

export default CourseService;