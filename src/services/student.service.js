let students = [];
let nextId = 1;

function create({ name, email, course, age }) {
  const timestamp = new Date().toISOString();
  const student = {
    id: nextId++,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    course: course.trim(),
    ...(age !== undefined && { age }),
    createdAt: timestamp,
    updatedAt: timestamp
  };

  students.push(student);
  return student;
}

function getAll() {
  return students;
}

function getById(id) {
  return students.find((student) => student.id === Number(id));
}

function update(id, changes) {
  const student = getById(id);
  if (!student) return null;

  if (changes.name !== undefined) student.name = changes.name.trim();
  if (changes.email !== undefined) student.email = changes.email.trim().toLowerCase();
  if (changes.course !== undefined) student.course = changes.course.trim();
  if (changes.age !== undefined) student.age = changes.age;
  student.updatedAt = new Date().toISOString();

  return student;
}

function remove(id) {
  const index = students.findIndex((student) => student.id === Number(id));
  if (index === -1) return false;

  students.splice(index, 1);
  return true;
}

module.exports = { create, getAll, getById, update, remove };
