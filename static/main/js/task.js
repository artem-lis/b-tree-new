        document.addEventListener('DOMContentLoaded', function() {
            // Элементы DOM
            const taskInput = document.getElementById('taskInput');
            const addTaskBtn = document.getElementById('addTaskBtn');
            const taskList = document.getElementById('taskList');
            const emptyState = document.getElementById('emptyState');
            const filterButtons = document.querySelectorAll('.filter-btn');
            
            // Статистика
            const totalTasksEl = document.getElementById('totalTasks');
            const completedTasksEl = document.getElementById('completedTasks');
            const pendingTasksEl = document.getElementById('pendingTasks');
            
            // Загрузка заданий из localStorage
            let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
            let currentFilter = 'all';
            
            // Инициализация
            updateStatistics();
            renderTasks();
            
            // Обработчик добавления задания
            addTaskBtn.addEventListener('click', addTask);
            taskInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') addTask();
            });
            
            // Функция добавления задания
            function addTask() {
                const taskText = taskInput.value.trim();
                if (taskText === '') {
                    showMessage('Введите текст задания', 'error');
                    return;
                }
                
                const newTask = {
                    id: Date.now(),
                    text: taskText,
                    completed: false,
                    priority: getRandomPriority()
                };
                
                tasks.push(newTask);
                saveTasks();
                renderTasks();
                updateStatistics();
                
                taskInput.value = '';
                taskInput.focus();
                
                showMessage('Задание успешно добавлено', 'success');
            }
            
            // Функция отрисовки заданий
            function renderTasks() {
                taskList.innerHTML = '';
                
                // Фильтрация заданий
                let filteredTasks = tasks;
                if (currentFilter === 'pending') {
                    filteredTasks = tasks.filter(task => !task.completed);
                } else if (currentFilter === 'completed') {
                    filteredTasks = tasks.filter(task => task.completed);
                }
                
                // Показ/скрытие пустого состояния
                if (filteredTasks.length === 0) {
                    emptyState.style.display = 'block';
                } else {
                    emptyState.style.display = 'none';
                }
                
                // Создание элементов заданий
                filteredTasks.forEach(task => {
                    const taskItem = document.createElement('li');
                    taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
                    taskItem.dataset.id = task.id;
                    
                    taskItem.innerHTML = `
                        <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                        <span class="task-text">${task.text}</span>
                        <span class="task-priority priority-${task.priority}">${getPriorityText(task.priority)}</span>
                        <div class="task-actions">
                            <button class="task-action-btn edit-btn" title="Редактировать"><i class="fas fa-edit"></i></button>
                            <button class="task-action-btn delete-btn" title="Удалить"><i class="fas fa-trash"></i></button>
                        </div>
                    `;
                    
                    taskList.appendChild(taskItem);
                    
                    // Обработчики для элементов задания
                    const checkbox = taskItem.querySelector('.task-checkbox');
                    const editBtn = taskItem.querySelector('.edit-btn');
                    const deleteBtn = taskItem.querySelector('.delete-btn');
                    const taskTextEl = taskItem.querySelector('.task-text');
                    
                    checkbox.addEventListener('change', function() {
                        toggleTaskCompletion(task.id);
                    });
                    
                    deleteBtn.addEventListener('click', function() {
                        deleteTask(task.id);
                    });
                    
                    editBtn.addEventListener('click', function() {
                        editTask(task.id, taskTextEl);
                    });
                });
            }
            
            // Функция переключения состояния выполнения
            function toggleTaskCompletion(taskId) {
                const taskIndex = tasks.findIndex(task => task.id === taskId);
                if (taskIndex !== -1) {
                    tasks[taskIndex].completed = !tasks[taskIndex].completed;
                    saveTasks();
                    renderTasks();
                    updateStatistics();
                    
                    const message = tasks[taskIndex].completed 
                        ? 'Задание отмечено как выполненное' 
                        : 'Задание возвращено в активные';
                    showMessage(message, 'success');
                }
            }
            
            // Функция удаления задания
            function deleteTask(taskId) {
                if (confirm('Вы уверены, что хотите удалить это задание?')) {
                    tasks = tasks.filter(task => task.id !== taskId);
                    saveTasks();
                    renderTasks();
                    updateStatistics();
                    showMessage('Задание удалено', 'success');
                }
            }
            
            // Функция редактирования задания
            function editTask(taskId, taskTextEl) {
                const currentText = taskTextEl.textContent;
                const newText = prompt('Редактировать задание:', currentText);
                
                if (newText !== null && newText.trim() !== '') {
                    const taskIndex = tasks.findIndex(task => task.id === taskId);
                    if (taskIndex !== -1) {
                        tasks[taskIndex].text = newText.trim();
                        saveTasks();
                        renderTasks();
                        showMessage('Задание отредактировано', 'success');
                    }
                } else if (newText !== null) {
                    showMessage('Текст задания не может быть пустым', 'error');
                }
            }
            
            // Функция обновления статистики
            function updateStatistics() {
                const total = tasks.length;
                const completed = tasks.filter(task => task.completed).length;
                const pending = total - completed;
                
                totalTasksEl.textContent = total;
                completedTasksEl.textContent = completed;
                pendingTasksEl.textContent = pending;
            }
            
            // Функция сохранения заданий в localStorage
            function saveTasks() {
                localStorage.setItem('tasks', JSON.stringify(tasks));
            }
            
            // Функция показа сообщений
            function showMessage(text, type) {
                // Создаем элемент сообщения
                const messageEl = document.createElement('div');
                messageEl.className = `message ${type}`;
                messageEl.textContent = text;
                messageEl.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 15px 25px;
                    border-radius: 10px;
                    color: white;
                    font-weight: 600;
                    z-index: 1000;
                    animation: slideIn 0.3s ease-out;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                `;
                
                if (type === 'success') {
                    messageEl.style.backgroundColor = '#4CAF50';
                } else if (type === 'error') {
                    messageEl.style.backgroundColor = '#F44336';
                }
                
                document.body.appendChild(messageEl);
                
                // Удаляем сообщение через 3 секунды
                setTimeout(() => {
                    messageEl.style.animation = 'slideOut 0.3s ease-out forwards';
                    setTimeout(() => {
                        document.body.removeChild(messageEl);
                    }, 300);
                }, 3000);
            }
            
            // Добавляем стили для анимации сообщений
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
            
            // Обработчики фильтров
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Убираем активный класс у всех кнопок
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    // Добавляем активный класс нажатой кнопке
                    this.classList.add('active');
                    
                    // Устанавливаем текущий фильтр
                    currentFilter = this.dataset.filter;
                    
                    // Перерисовываем задания
                    renderTasks();
                });
            });
            
            // Вспомогательные функции
            function getRandomPriority() {
                const priorities = ['low', 'medium', 'high'];
                return priorities[Math.floor(Math.random() * priorities.length)];
            }
            
            function getPriorityText(priority) {
                const priorityTexts = {
                    'low': 'Низкий',
                    'medium': 'Средний',
                    'high': 'Высокий'
                };
                return priorityTexts[priority];
            }
            
            // Добавим несколько примеров заданий при первом посещении
            if (tasks.length === 0) {
                const exampleTasks = [
                    { id: 1, text: 'Создать список заданий', completed: true, priority: 'high' },
                    { id: 2, text: 'Изучить новый фреймворк', completed: false, priority: 'high' },
                    { id: 3, text: 'Подготовить презентацию', completed: false, priority: 'medium' },
                    { id: 4, text: 'Ответить на электронные письма', completed: false, priority: 'low' },
                    { id: 5, text: 'Запланировать встречу с командой', completed: true, priority: 'medium' }
                ];
                
                tasks = exampleTasks;
                saveTasks();
                renderTasks();
                updateStatistics();
            }
        });