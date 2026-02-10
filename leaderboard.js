
function updateLeaderboard() {
    const scoresList = document.getElementById('scores-list');
    scoresList.innerHTML = '';

    
    const sortedUsers = Object.entries(users).sort((a, b) => (b[1].score || 0) - (a[1].score || 0));


    sortedUsers.forEach(([username, data], index) => {
        const li = document.createElement('li');
        const score = data.score || 0;
        li.textContent = `${index + 1}. ${username}: ${score}`;
        scoresList.appendChild(li);
    });

 
    if (sortedUsers.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No scores yet. Be the first to play!';
        scoresList.appendChild(li);
    }
}


document.getElementById('back-to-game').addEventListener('click', showGame);


document.getElementById('leaderboard-btn').addEventListener('click', showLeaderboard);
 