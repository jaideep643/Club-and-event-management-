// Authentication System
let currentUser = null;
let users = JSON.parse(localStorage.getItem('clubUsers')) || [];
let userActivities = JSON.parse(localStorage.getItem('userActivities')) || {};

// Initialize auth system
function initAuth() {
    updateAuthUI();
    
    // Check if user is already logged in
    const loggedInUserId = localStorage.getItem('loggedInUserId');
    if (loggedInUserId) {
        const user = users.find(u => u.id === loggedInUserId);
        if (user) {
            currentUser = user;
            updateAuthUI();
        }
    }
}

// Update UI based on auth state
function updateAuthUI() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const userProfile = document.getElementById('userProfile');
    
    if (!loginBtn || !registerBtn || !userProfile) return;
    
    if (currentUser) {
        loginBtn.style.display = 'none';
        registerBtn.style.display = 'none';
        userProfile.style.display = 'flex';
        document.getElementById('usernameDisplay').textContent = currentUser.name;
        document.getElementById('userAvatar').src = currentUser.avatar || 'img/default-avatar.jpg';
    } else {
        loginBtn.style.display = 'inline-block';
        registerBtn.style.display = 'inline-block';
        userProfile.style.display = 'none';
    }
}

// Setup auth event listeners
function setupAuthEventListeners() {
    // Login/Register buttons
    document.getElementById('loginBtn')?.addEventListener('click', () => {
        document.getElementById('loginModal').style.display = 'flex';
    });
    
    document.getElementById('registerBtn')?.addEventListener('click', () => {
        document.getElementById('registerModal').style.display = 'flex';
    });
    
    // Form submissions
    document.getElementById('loginForm')?.addEventListener('submit', handleLogin);
    document.getElementById('registerForm')?.addEventListener('submit', handleRegister);
    
    // Other auth-related event listeners...
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = user;
        localStorage.setItem('loggedInUserId', user.id);
        updateAuthUI();
        document.getElementById('loginModal').style.display = 'none';
        document.getElementById('loginForm').reset();
    } else {
        alert('Invalid email or password');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const userData = {
        id: Date.now().toString(),
        name: document.getElementById('regName').value,
        email: document.getElementById('regEmail').value,
        studentId: document.getElementById('regStudentId').value,
        password: document.getElementById('regPassword').value,
        avatar: document.getElementById('regAvatar').value || 'img/default-avatar.jpg'
    };
    
    if (users.some(u => u.email === userData.email)) {
        alert('Email already registered');
        return;
    }
    
    users.push(userData);
    localStorage.setItem('clubUsers', JSON.stringify(users));
    
    currentUser = userData;
    localStorage.setItem('loggedInUserId', userData.id);
    updateAuthUI();
    document.getElementById('registerModal').style.display = 'none';
    document.getElementById('registerForm').reset();
}

// Initialize when loaded
document.addEventListener('DOMContentLoaded', () => {
    initAuth();
    setupAuthEventListeners();
});