
let currentUser = null;
let users = JSON.parse(localStorage.getItem('users')) || {};


document.getElementById('login-btn').addEventListener('click', () => {
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;

    if (users[username] && users[username].password === password) {
        currentUser = username;
        showGame();
        clearAuthFields();
    } else {
        alert('Invalid username or password. Please try again.');
    }
});


document.getElementById('signup-btn').addEventListener('click', () => {
    const username = document.getElementById('signup-username').value.trim();
    const password = document.getElementById('signup-password').value;

    if (!username || !password) {
        alert('Please enter both username and password.');
        return;
    }

    if (users[username]) {
        alert('Username already exists. Please choose a different one.');
        return;
    }

    
    users[username] = { password, score: 0 };
    localStorage.setItem('users', JSON.stringify(users));
    currentUser = username;
    showGame();
    clearAuthFields();
});


document.getElementById('show-signup').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('signup-form').style.display = 'block';
});

document.getElementById('show-login').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('signup-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
});


document.getElementById('logout-btn').addEventListener('click', () => {
    currentUser = null;
    showAuth();
});


function showAuth() {
    document.getElementById('auth-container').style.display = 'block';
    document.getElementById('game-container').style.display = 'none';
    document.getElementById('leaderboard').style.display = 'none';
}

function showGame() {
    document.getElementById('auth-container').style.display = 'none';
    document.getElementById('game-container').style.display = 'block';
    document.getElementById('leaderboard').style.display = 'none';
}

function showLeaderboard() {
    document.getElementById('auth-container').style.display = 'none';
    document.getElementById('game-container').style.display = 'none';
    document.getElementById('leaderboard').style.display = 'block';
    updateLeaderboard();
}

function clearAuthFields() {
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('signup-username').value = '';
    document.getElementById('signup-password').value = '';
}


showAuth();
