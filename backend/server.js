const express = require('express');
const cors = require('cors');
const fs = require('fs/promises');
const path = require('path');

const app = express();
app.use(cors({ origin: ['http://localhost:4200', 'http://localhost:4201'] }));
app.use(express.json());

const COURSES = path.join(__dirname, 'data', 'courses.json');
const ENROLLMENTS = path.join(__dirname, 'data', 'enrollments.json');
const readJson = async (file) => JSON.parse(await fs.readFile(file, 'utf8'));

// 1. List all courses

app.get('/api/courses', async (req, res) => {
  res.json(await readJson(COURSES));
});

// 2. One course by id
app.get('/api/courses/:id', async (req, res) => {
  const courses = await readJson(COURSES);
  const course = courses.find(c => c.id === Number(req.params.id));
  course ? res.json(course) : res.status(404).json({ message: 'Course not found' });
});

// 3. Save an enrolment
app.post('/api/enrollments', async (req, res) => {
  const { courseId, name, email } = req.body;
  if (!courseId || !name || !email)
    return res.status(400).json({ message: 'courseId, name and email are required' });

  const courses = await readJson(COURSES);
  if (!courses.some(c => c.id === Number(courseId)))
    return res.status(404).json({ message: 'Course not found' });

  const list = await readJson(ENROLLMENTS);
  const enrollment = { id: Date.now(), courseId: Number(courseId), name, email, date: new Date().toISOString() };
  list.push(enrollment);
  await fs.writeFile(ENROLLMENTS, JSON.stringify(list, null, 2));
  res.status(201).json(enrollment);
});

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
