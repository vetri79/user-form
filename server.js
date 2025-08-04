const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public'))); // Serves front2.html and hireme.html

// Endpoint to receive form data
app.post('/submit', (req, res) => {
  const { name, company, email } = req.body;
  const submission = { name, company, email, submittedAt: new Date().toISOString() };

  const filePath = path.join(__dirname, 'submissions.json');
  let submissions = [];

  // Read existing data
  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath);
    submissions = JSON.parse(data);
  }

  submissions.push(submission);

  // Save updated data
  fs.writeFileSync(filePath, JSON.stringify(submissions, null, 2));

  res.json({ message: 'Form submitted and saved!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
