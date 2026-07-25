const express = require('express');
const studentController = require('../controllers/student.controller');
const validateStudent = require('../middleware/validateStudent');

const router = express.Router();

router.route('/')
  .post(validateStudent, studentController.createStudent)
  .get(studentController.getStudents);

router.route('/:id')
  .get(studentController.getStudentById)
  .patch(validateStudent, studentController.updateStudent)
  .delete(studentController.deleteStudent);

module.exports = router;
