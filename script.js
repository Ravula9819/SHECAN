function loadUserData() {
  fetch('http://localhost:5000/api/user')
    .then(response => response.json())
    .then(data => {
      document.getElementById('name').textContent = data.name;
      document.getElementById('referral').textContent = data.referralCode;
      document.getElementById('donations').textContent = data.donations;
    })
    .catch(error => {
      console.error('❌ Error fetching data from backend:', error);
      alert("Couldn't load data from backend. Is the server running?");
    });
}
function loadLeaderboard() {
  fetch('leaderboardData.json')
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById('leaderboard-body');
      data.forEach(entry => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${entry.rank}</td>
          <td>${entry.name}</td>
          <td>${entry.referral}</td>
          <td>${entry.donations}</td>
        `;
        tbody.appendChild(row);
      });
    })
    .catch(err => {
      console.error("Leaderboard fetch error:", err);
    });
}
