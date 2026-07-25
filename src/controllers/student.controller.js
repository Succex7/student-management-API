const studentService = require('../services/student.service');

function createStudent(req, res) {
  const student = studentService.create(req.body);
  res.status(201).json({ data: student });
}

function getStudents(req, res) {
  const students = studentService.getAll();
  res.status(200).json({ results: students.length, data: students });
}

function getStudentById(req, res, next) {
  const student = studentService.getById(req.params.id);
  if (!student) return next({ statusCode: 404, message: 'Student not found.' });
  res.status(200).json({ data: student });
}

function updateStudent(req, res, next) {
  const student = studentService.update(req.params.id, req.body);
  if (!student) return next({ statusCode: 404, message: 'Student not found.' });
  res.status(200).json({ data: student });
}

function deleteStudent(req, res, next) {
  if (!studentService.remove(req.params.id)) {
    return next({ statusCode: 404, message: 'Student not found.' });
  }
  res.status(204).send();
}

module.exports = { createStudent, getStudents, getStudentById, updateStudent, deleteStudent };
