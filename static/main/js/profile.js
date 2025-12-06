// Mock Data
const mockData = {
    tasks: [
        { id: 1, title: "Заполнить форму оценки 360°", deadline: "До 20 ноября", priority: "high", completed: false },
        { id: 2, title: "Пройти курс по безопасности", deadline: "До 15 ноября", priority: "medium", completed: true },
        { id: 3, title: "Подготовить отчет по квартальным целям", deadline: "До 25 ноября", priority: "medium", completed: false },
        { id: 4, title: "Обновить профиль в системе", deadline: "До 18 ноября", priority: "low", completed: false }
    ],
    
    activities: [
        { id: 1, icon: "fa-star", text: "Получено достижение 'Активный игрок'", time: "2 часа назад", color: "#fdcb6e" },
        { id: 2, icon: "fa-shopping-cart", text: "Куплено худи 'Premium Edition'", time: "Вчера", color: "#6c5ce7" },
        { id: 3, icon: "fa-trophy", text: "Переход на 24 уровень", time: "2 дня назад", color: "#00b894" },
        { id: 4, icon: "fa-users", text: "Добавлен новый друг: Мария", time: "3 дня назад", color: "#1482FF" }
    ],
    
    documents: [
        { id: 1, name: "Трудовой договор", type: "pdf", size: "2.4 МБ", date: "01.11.2025" },
        { id: 2, name: "Справка 2-НДФЛ за октябрь", type: "word", size: "1.1 МБ", date: "10.11.2025" },
        { id: 3, name: "Отчет по командировке", type: "excel", size: "0.8 МБ", date: "05.11.2025" }
    ],
    
    notifications: [
        { id: 1, title: "Одобрен отпуск", text: "Ваш отпуск на следующей неделе одобрен", time: "10:30", read: false },
        { id: 2, title: "Назначена встреча", text: "Запланирована встреча с HR на 16 ноября", time: "09:15", read: false },
        { id: 3, title: "Новый курс", text: "Доступен новый курс обучения 'Продвинутый JS'", time: "Вчера", read: false },
        { id: 4, title: "Обновление системы", text: "Запланировано обновление системы 18 ноября", time: "2 дня назад", read: true }
    ]
};

// DOM Elements
const tasksList = document.getElementById('tasksList');
const activityList = document.getElementById('activityList');
const documentsList = document.getElementById('documentsList');
const notificationsList = document.getElementById('notificationsList');
const notificationCount = document.getElementById('notificationCount');
const notificationsBtn = document.getElementById('notificationsBtn');
const notificationsPanel = document.getElementById('notificationsPanel');
const quickModal = document.getElementById('quickModal');
const modalBody = document.getElementById('modalBody');
const modalTitle = document.getElementById('modalTitle');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    loadActivities();
    loadDocuments();
    loadNotifications();
    setupEventListeners();
});

// Load Tasks
function loadTasks() {
    tasksList.innerHTML = '';
    mockData.tasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
        taskItem.innerHTML = `
            <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="toggleTask(${task.id})">
                ${task.completed ? '<i class="fas fa-check"></i>' : ''}
            </div>
            <div class="task-details">
                <div class="task-title">${task.title}</div>
                <div class="task-deadline">
                    <i class="far fa-clock"></i> ${task.deadline}
                </div>
            </div>
            <div class="task-priority priority-${task.priority}">
                ${task.priority === 'high' ? 'Срочно' : task.priority === 'medium' ? 'Средний' : 'Низкий'}
            </div>
        `;
        tasksList.appendChild(taskItem);
    });
}

// Load Activities
function loadActivities() {
    activityList.innerHTML = '';
    mockData.activities.forEach(activity => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <div class="activity-icon" style="background: ${activity.color + '20'}; color: ${activity.color}">
                <i class="fas ${activity.icon}"></i>
            </div>
            <div class="activity-details">
                <div class="activity-text">${activity.text}</div>
                <div class="activity-time">
                    <i class="far fa-clock"></i> ${activity.time}
                </div>
            </div>
        `;
        activityList.appendChild(activityItem);
    });
}

// Load Documents
function loadDocuments() {
    documentsList.innerHTML = '';
    mockData.documents.forEach(doc => {
        const docItem = document.createElement('div');
        docItem.className = 'document-item';
        docItem.innerHTML = `
            <div class="doc-icon">
                <i class="fas fa-file-${doc.type}"></i>
            </div>
            <div class="doc-details">
                <div class="doc-name">${doc.name}</div>
                <div class="doc-meta">${doc.date} • ${doc.size}</div>
            </div>
            <a href="#" class="doc-download" onclick="downloadDocument(${doc.id})">
                <i class="fas fa-download"></i>
            </a>
        `;
        documentsList.appendChild(docItem);
    });
}

// Load Notifications
function loadNotifications() {
    notificationsList.innerHTML = '';
    const unreadCount = mockData.notifications.filter(n => !n.read).length;
    notificationCount.textContent = unreadCount;
    
    mockData.notifications.forEach(notification => {
        const notificationItem = document.createElement('div');
        notificationItem.className = `notification-item ${notification.read ? 'read' : 'unread'}`;
        notificationItem.innerHTML = `
            <div class="notification-dot ${notification.read ? '' : 'unread'}"></div>
            <div class="notification-content">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-text">${notification.text}</div>
                <div class="notification-time">${notification.time}</div>
            </div>
            <button class="notification-action" onclick="markNotificationAsRead(${notification.id})">
                <i class="fas fa-check"></i>
            </button>
        `;
        notificationsList.appendChild(notificationItem);
    });
}

// Toggle Task Completion
function toggleTask(taskId) {
    const task = mockData.tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        loadTasks();
        
        showToast(task.completed ? 'Задание выполнено!' : 'Задание возобновлено', 'success');
    }
}

// Show Quick Action Modal
function showQuickAction(action) {
    let content = '';
    
    switch(action) {
        case 'vacation':
            modalTitle.textContent = 'Подача заявки на отпуск';
            content = `
                <form id="vacationForm">
                    <div class="form-group">
                        <label>Тип отпуска</label>
                        <select class="form-control">
                            <option>Ежегодный оплачиваемый</option>
                            <option>Без сохранения зарплаты</option>
                            <option>Учебный</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Дата начала</label>
                        <input type="date" class="form-control" value="2025-12-01">
                    </div>
                    <div class="form-group">
                        <label>Дата окончания</label>
                        <input type="date" class="form-control" value="2025-12-14">
                    </div>
                    <div class="form-group">
                        <label>Комментарий</label>
                        <textarea class="form-control" rows="3" placeholder="Дополнительная информация"></textarea>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn-secondary" onclick="closeQuickModal()">Отмена</button>
                        <button type="submit" class="btn-primary" onclick="submitVacation()">Отправить</button>
                    </div>
                </form>
            `;
            break;
            
        case 'document':
            modalTitle.textContent = 'Заказ документов';
            content = `
                <form id="documentForm">
                    <div class="form-group">
                        <label>Тип документа</label>
                        <select class="form-control">
                            <option>Справка 2-НДФЛ</option>
                            <option>Справка о заработной плате</option>
                            <option>Трудовая книжка</option>
                            <option>Копия трудового договора</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Период</label>
                        <input type="month" class="form-control" value="2025-11">
                    </div>
                    <div class="form-group">
                        <label>Количество экземпляров</label>
                        <input type="number" class="form-control" value="1" min="1" max="10">
                    </div>
                    <div class="form-group">
                        <label>Цель получения</label>
                        <input type="text" class="form-control" placeholder="Для банка/Для визы...">
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn-secondary" onclick="closeQuickModal()">Отмена</button>
                        <button type="submit" class="btn-primary" onclick="submitDocument()">Заказать</button>
                    </div>
                </form>
            `;
            break;
            
        case 'support':
            modalTitle.textContent = 'Техническая поддержка';
            content = `
                <form id="supportForm">
                    <div class="form-group">
                        <label>Тип проблемы</label>
                        <select class="form-control">
                            <option>Техническая неисправность</option>
                            <option>Вопрос по системе</option>
                            <option>Ошибка в данных</option>
                            <option>Другое</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Приоритет</label>
                        <select class="form-control">
                            <option>Низкий</option>
                            <option>Средний</option>
                            <option>Высокий</option>
                            <option>Критический</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Описание проблемы</label>
                        <textarea class="form-control" rows="4" placeholder="Подробно опишите проблему..."></textarea>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn-secondary" onclick="closeQuickModal()">Отмена</button>
                        <button type="submit" class="btn-primary" onclick="submitSupport()">Отправить</button>
                    </div>
                </form>
            `;
            break;
    }
    
    modalBody.innerHTML = content;
    quickModal.classList.add('active');
}

// Close Quick Modal
function closeQuickModal() {
    quickModal.classList.remove('active');
}

// Show Notifications
function showNotifications() {
    notificationsPanel.classList.add('active');
}

// Close Notifications
function closeNotifications() {
    notificationsPanel.classList.remove('active');
}

// Mark Notification as Read
function markNotificationAsRead(notificationId) {
    const notification = mockData.notifications.find(n => n.id === notificationId);
    if (notification && !notification.read) {
        notification.read = true;
        loadNotifications();
        showToast('Уведомление отмечено как прочитанное');
    }
}

// Mark All as Read
function markAllAsRead() {
    mockData.notifications.forEach(n => n.read = true);
    loadNotifications();
    showToast('Все уведомления отмечены как прочитанные');
}

// Download Document
function downloadDocument(docId) {
    const doc = mockData.documents.find(d => d.id === docId);
    if (doc) {
        showToast(`Скачивание документа: ${doc.name}`, 'info');
    }
}

// Submit Actions
function submitVacation() {
    closeQuickModal();
    showToast('Заявка на отпуск отправлена на рассмотрение', 'success');
}

function submitDocument() {
    closeQuickModal();
    showToast('Заказ документа отправлен', 'success');
}

function submitSupport() {
    closeQuickModal();
    showToast('Обращение в поддержку отправлено', 'success');
}

// Show Toast Notification
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        </div>
        <div class="toast-message">${message}</div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Setup Event Listeners
function setupEventListeners() {
    // Notifications button
    notificationsBtn.addEventListener('click', showNotifications);
    
    // Close notifications on outside click
    document.addEventListener('click', (e) => {
        if (!notificationsPanel.contains(e.target) && !notificationsBtn.contains(e.target)) {
            closeNotifications();
        }
        if (!quickModal.contains(e.target) && quickModal.classList.contains('active')) {
            closeQuickModal();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeNotifications();
            closeQuickModal();
        }
        if (e.ctrlKey && e.key === 'n') {
            e.preventDefault();
            showNotifications();
        }
    });
}

// Export functions for HTML
window.showQuickAction = showQuickAction;
window.closeQuickModal = closeQuickModal;
window.showNotifications = showNotifications;
window.closeNotifications = closeNotifications;
window.markNotificationAsRead = markNotificationAsRead;
window.markAllAsRead = markAllAsRead;
window.downloadDocument = downloadDocument;
window.toggleTask = toggleTask;
window.submitVacation = submitVacation;
window.submitDocument = submitDocument;
window.submitSupport = submitSupport;