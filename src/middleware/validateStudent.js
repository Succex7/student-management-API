function validateStudent(req, res, next) {
  const { name, email, course, age } = req.body;
  const isCreating = req.method === 'POST';

  if (isCreating && (!name || !email || !course)) {
    return res.status(400).json({ message: 'name, email, and course are required.' });
  }
  if (name !== undefined && (typeof name !== 'string' || !name.trim())) {
    return res.status(400).json({ message: 'name must be a non-empty string.' });
  }
  if (email !== undefined && (typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email))) {
    return res.status(400).json({ message: 'email must be valid.' });
  }
  if (course !== undefined && (typeof course !== 'string' || !course.trim())) {
    return res.status(400).json({ message: 'course must be a non-empty string.' });
  }
  if (age !== undefined && (!Number.isInteger(age) || age < 1)) {
    return res.status(400).json({ message: 'age must be a positive whole number.' });
  }

  next();
}

module.exports = validateStudent;
