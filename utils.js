utils.js
// ==================== SISTEMA DE AUTENTICAÇÃO ====================

// Usuários
function getUsers() {
    return JSON.parse(localStorage.getItem('pickupclub_users')) || [];
}

function saveUsers(users) {
    localStorage.setItem('pickupclub_users', JSON.stringify(users));
}

// Veículos
function getVehicles() {
    return JSON.parse(localStorage.getItem('pickupclub_vehicles')) || [];
}

function saveVehicles(vehicles) {
    localStorage.setItem('pickupclub_vehicles', JSON.stringify(vehicles));
}

// Sessão atual
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('pickupclub_currentUser')) || null;
}

function setCurrentUser(user) {
    localStorage.setItem('pickupclub_currentUser', JSON.stringify(user));
}

function isLoggedIn() {
    return getCurrentUser() !== null;
}

function logout() {
    localStorage.removeItem('pickupclub_currentUser');
    window.location.href = 'index.html';
}

// Verifica se é administrador
function isAdmin() {
    const user = getCurrentUser();
    return user && user.role === 'admin';
}

// ==================== SISTEMA DE NOTIFICAÇÕES ====================
function showNotification(message, type = 'success') {
    const existing = document.getElementById('global-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.id = 'global-notification';
    notification.className = `notification ${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);
    setTimeout(() => notification.classList.add('show'), 100);

    setTimeout(() => {
        notification.classList.remove('show');
        notification.remove();
    }, 3000);
}
