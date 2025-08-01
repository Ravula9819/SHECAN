const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors()); // allows frontend to fetch from backend

// Serve dummy user data
app.get('/api/user', (req, res) => {
  res.json({
    name: "Ravula Namratha",
    referralCode: "namratha2025",
    donations: 4250
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}/api/user`);
});
function loadUserData() {
  fetch('http://localhost:5000/api/user')
    .then(response => response.json())
    .then(data => {
      document.getElementById('name').textContent = data.name;
      document.getElementById('referral').textContent = data.referralCode;
      document.getElementById('donations').textContent = data.donations;
    });
}
