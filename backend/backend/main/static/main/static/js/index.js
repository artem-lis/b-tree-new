// Mock Data
const mockData = {
    topUsers: [
        { id: 1, name: "Иван", score: 999, avatar: "И", rank: 1 },
        { id: 2, name: "Мария", score: 850, avatar: "М", rank: 2 },
        { id: 3, name: "Алексей", score: 720, avatar: "А", rank: 3 },
        { id: 4, name: "Елена", score: 680, avatar: "Е", rank: 4 },
        { id: 5, name: "Дмитрий", score: 550, avatar: "Д", rank: 5 }
    ],
    
    tasks: {
        day: [
            { id: 1, name: "Ежедневный вход", reward: 11, progress: "10/10", completed: true },
            { id: 2, name: "Заработать 100 очков", reward: 25, progress: "85/100", completed: false },
            { id: 3, name: "Победить 5 раз", reward: 50, progress: "3/5", completed: false },
            { id: 4, name: "Пригласить друга", reward: 100, progress: "0/1", completed: false },
            { id: 5, name: "Достичь 10 уровня", reward: 200, progress: "7/10", completed: false }
        ],
        week: [
            { id: 6, name: "Еженедельный квест", reward: 150, progress: "3/7", completed: false },
            { id: 7, name: "Победить 20 раз", reward: 300, progress: "12/20", completed: false }
        ],
        month: [
            { id: 8, name: "Ежемесячное задание", reward: 1000, progress: "15/30", completed: false }
        ]
    },
    
    chats: [
        { id: 1, name: "Иван", status: "online", unread: 3 },
        { id: 2, name: "Мария", status: "online", unread: 0 },
        { id: 3, name: "Алексей", status: "offline", unread: 1 },
        { id: 4, name: "Елена", status: "online", unread: 0 },
        { id: 5, name: "Дмитрий", status: "offline", unread: 0 }
    ],
    
    friends: [
        { id: 1, name: "Иван", status: "online", playing: "HR Game" },
        { id: 2, name: "Мария", status: "online", playing: "Онлайн" },
        { id: 3, name: "Алексей", status: "offline", playing: "Был 2ч назад" },
        { id: 4, name: "Елена", status: "online", playing: "В меню" }
    ]
};

// DOM Elements
let cartCount = 0;
const cartCountElement = document.getElementById('cartCount');
const cartBtn = document.getElementById('cartBtn');
const topUsersContainer = document.getElementById('topUsers');
const tasksContainer = document.getElementById('tasksContainer');
const chatsList = document.getElementById('chatsList');
const friendsList = document.getElementById('friendsList');

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    loadTopUsers();
    loadTasks('day');
    loadChats();
    loadFriends();
    setupEventListeners();
    setupNavigation();
});

// Load Top Users
function loadTopUsers() {
    topUsersContainer.innerHTML = '';
    mockData.topUsers.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = 'user-card';
        userCard.innerHTML = `
            <div class="user-info">
                <div class="user-avatar">${user.avatar}</div>
                <div>
                    <div class="user-name">${user.name}</div>
                    <div class="user-rank">#${user.rank}</div>
                </div>
            </div>
            <div class="user-score">
                <i class="fas fa-star"></i>
                <span>${user.score}</span>
            </div>
        `;
        userCard.addEventListener('click', () => viewUserProfile(user.id));
        topUsersContainer.appendChild(userCard);
    });
}

// Load Tasks
function loadTasks(period) {
    tasksContainer.innerHTML = '';
    const tasks = mockData.tasks[period] || [];
    
    tasks.forEach(task => {
        const taskCard = document.createElement('div');
        taskCard.className = `task-card ${task.completed ? 'completed' : ''}`;
        taskCard.innerHTML = `
            <div class="task-name">${task.name}</div>
            <div class="task-details">
                <div class="task-reward">
                    <i class="fas fa-star"></i>
                    <span>${task.reward}</span>
                </div>
                <div class="task-progress">${task.progress}</div>
            </div>
        `;
        taskCard.addEventListener('click', () => {completeTask(task.id); });
        
        tasksContainer.appendChild(taskCard);
    });
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.period === period) {
            btn.classList.add('active');
        }
    });
}

// Load Chats
function loadChats() {
    chatsList.innerHTML = '';
    mockData.chats.forEach(chat => {
        const chatItem = document.createElement('div');
        chatItem.className = 'chat-item';
        chatItem.innerHTML = `
            <div class="user-avatar">${chat.name.charAt(0)}</div>
            <div class="user-name">${chat.name}</div>
            <div class="status-indicator ${chat.status === 'online' ? 'status-online' : 'status-offline'}"></div>
            ${chat.unread > 0 ? `<span class="unread-count">${chat.unread}</span>` : ''}
        `;
        chatItem.addEventListener('click', () => openChat(chat.id));
        chatsList.appendChild(chatItem);
    });
}

// Load Friends
function loadFriends() {
    friendsList.innerHTML = '';
    mockData.friends.forEach(friend => {
        const friendItem = document.createElement('div');
        friendItem.className = 'friend-item';
        friendItem.innerHTML = `
            <div class="user-avatar">${friend.name.charAt(0)}</div>
            <div style="flex: 1;">
                <div class="user-name">${friend.name}</div>
                <div class="user-status">${friend.playing}</div>
            </div>
            <div class="status-indicator ${friend.status === 'online' ? 'status-online' : 'status-offline'}"></div>
        `;
        friendItem.addEventListener('click', () => viewFriendProfile(friend.id));
        friendsList.appendChild(friendItem);
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Filter buttons for tasks
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            loadTasks(btn.dataset.period);
        });
    });
    
    // Cart button
    cartBtn.addEventListener('click', () => {
        // cartCount++;
        updateCartCount();
        showNotification('У вас '+ cartCount + ' валюты');
    });
    
    // Navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            setTimeout(1000);
            showNotification(`Переход на страницу: ${btn.textContent}`);
            
        });
    });
}

// Setup Navigation
function setupNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Here you would typically load different page content
            console.log(`Navigating to: ${this.dataset.page}`);
        });
    });
}

// Update Cart Count
function updateCartCount() {
    cartCountElement.textContent = cartCount;
    cartCountElement.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartCountElement.style.transform = 'scale(1)';
    }, 300);
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #1482FF, #6c5ce7);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Additional Functions
function viewUserProfile(userId) {
    showNotification(`Просмотр профиля пользователя #${userId}`);
}

function completeTask(taskId) {
    showNotification(`Задание выполнено! +11 очков`);
}

function openChat(chatId) {
    showNotification(`Открыт чат #${chatId}`);
}

function viewFriendProfile(friendId) {
    showNotification(`Просмотр профиля друга #${friendId}`);
}

// Add refresh functionality
function refreshData() {
    loadTopUsers();
    loadChats();
    loadFriends();
    showNotification('Данные обновлены');
}

// Add auto-refresh every 30 seconds
setInterval(refreshData, 30000);

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'r') {
        e.preventDefault();
        refreshData();
    }
    if (e.key === 'Escape') {
        document.querySelectorAll('.notification').forEach(n => n.remove());
    }
});