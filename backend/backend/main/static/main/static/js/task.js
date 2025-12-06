        document.addEventListener('DOMContentLoaded', function() {
            // Элементы таймера
            const timerDisplay = document.getElementById('timerDisplay');
            const startTimerBtn = document.getElementById('startTimer');
            const pauseTimerBtn = document.getElementById('pauseTimer');
            const resetTimerBtn = document.getElementById('resetTimer');
            
            // Элементы прогресса
            const progressFill = document.getElementById('progressFill');
            const progressPercent = document.getElementById('progressPercent');
            
            // Элементы кнопок действий
            const saveBtn = document.getElementById('saveBtn');
            const submitBtn = document.getElementById('submitBtn');
            
            // Модальные окна
            const submitModal = document.getElementById('submitModal');
            const successModal = document.getElementById('successModal');
            const cancelSubmitBtn = document.getElementById('cancelSubmit');
            const confirmSubmitBtn = document.getElementById('confirmSubmit');
            const closeSuccessBtn = document.getElementById('closeSuccess');
            
            // Переменные таймера
            let timerInterval;
            let totalSeconds = 45 * 60; // 45 минут в секундах
            let isTimerRunning = false;
            
            // Инициализация
            updateTimerDisplay();
            updateProgress(65);
            
            // Функция обновления отображения таймера
            function updateTimerDisplay() {
                const minutes = Math.floor(totalSeconds / 60);
                const seconds = totalSeconds % 60;
                timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }
            
            // Функция обновления прогресса
            function updateProgress(percent) {
                progressFill.style.width = `${percent}%`;
                progressPercent.textContent = `${percent}%`;
            }
            
            // Таймер
            startTimerBtn.addEventListener('click', function() {
                if (!isTimerRunning) {
                    isTimerRunning = true;
                    timerInterval = setInterval(function() {
                        totalSeconds++;
                        updateTimerDisplay();
                    }, 1000);
                    
                    startTimerBtn.disabled = true;
                    pauseTimerBtn.disabled = false;
                }
            });
            
            pauseTimerBtn.addEventListener('click', function() {
                if (isTimerRunning) {
                    clearInterval(timerInterval);
                    isTimerRunning = false;
                    startTimerBtn.disabled = false;
                    pauseTimerBtn.disabled = true;
                }
            });
            
            resetTimerBtn.addEventListener('click', function() {
                clearInterval(timerInterval);
                isTimerRunning = false;
                totalSeconds = 45 * 60;
                updateTimerDisplay();
                startTimerBtn.disabled = false;
                pauseTimerBtn.disabled = true;
            });
            
            // Сохранение черновика
            saveBtn.addEventListener('click', function() {
                // Получаем содержимое редактора
                const code = document.getElementById('codeInput').value;
                const description = document.querySelector('.text-response-area').value;
                
                // Сохраняем в localStorage
                const draft = {
                    code: code,
                    description: description,
                    savedAt: new Date().toLocaleString(),
                    timeSpent: (45 * 60 - totalSeconds) // время в секундах
                };
                
                localStorage.setItem('assignmentDraft', JSON.stringify(draft));
                
                // Показываем уведомление
                showNotification('Черновик успешно сохранен!', 'success');
                
                // Анимация кнопки
                const originalText = saveBtn.innerHTML;
                saveBtn.innerHTML = '<i class="fas fa-check"></i> Сохранено!';
                saveBtn.style.backgroundColor = '#d4edda';
                saveBtn.style.color = '#155724';
                
                setTimeout(() => {
                    saveBtn.innerHTML = originalText;
                    saveBtn.style.backgroundColor = '';
                    saveBtn.style.color = '';
                }, 2000);
            });
            
            // Открытие модального окна сдачи
            submitBtn.addEventListener('click', function() {
                submitModal.style.display = 'flex';
            });
            
            // Закрытие модального окна сдачи
            cancelSubmitBtn.addEventListener('click', function() {
                submitModal.style.display = 'none';
            });
            
            // Подтверждение сдачи
            confirmSubmitBtn.addEventListener('click', function() {
                // Закрываем модальное окно сдачи
                submitModal.style.display = 'none';
                
                // Обновляем статус задания
                const statusElement = document.querySelector('.assignment-status');
                statusElement.innerHTML = '<i class="fas fa-check-circle"></i> Ожидает проверки';
                statusElement.className = 'assignment-status status-completed';
                
                // Показываем модальное окно успеха
                setTimeout(() => {
                    successModal.style.display = 'flex';
                }, 300);
            });
            
            // Закрытие модального окна успеха
            closeSuccessBtn.addEventListener('click', function() {
                successModal.style.display = 'none';
            });
            
            // Закрытие модальных окон при клике вне их
            window.addEventListener('click', function(event) {
                if (event.target === submitModal) {
                    submitModal.style.display = 'none';
                }
                if (event.target === successModal) {
                    successModal.style.display = 'none';
                }
            });
            
            // Автосохранение
            const autoSaveCheck = document.getElementById('autoSaveCheck');
            let autoSaveInterval;
            
            function toggleAutoSave() {
                if (autoSaveCheck.checked) {
                    autoSaveInterval = setInterval(function() {
                        // Автосохранение каждые 5 минут
                        if (document.getElementById('codeInput').value.trim() !== '') {
                            saveBtn.click();
                            showNotification('Автосохранение выполнено', 'info');
                        }
                    }, 5 * 60 * 1000); // 5 минут
                } else {
                    clearInterval(autoSaveInterval);
                }
            }
            
            autoSaveCheck.addEventListener('change', toggleAutoSave);
            toggleAutoSave(); // Инициализация автосохранения
            
            // Темный режим редактора
            const darkModeCheck = document.getElementById('darkModeCheck');
            const codeInput = document.getElementById('codeInput');
            const codeEditor = document.querySelector('.code-editor');
            
            darkModeCheck.addEventListener('change', function() {
                if (darkModeCheck.checked) {
                    codeEditor.style.backgroundColor = '#1a202c';
                    codeInput.style.backgroundColor = '#1a202c';
                    codeInput.style.color = '#e2e8f0';
                } else {
                    codeEditor.style.backgroundColor = '#2d3748';
                    codeInput.style.backgroundColor = '#2d3748';
                    codeInput.style.color = '#e2e8f0';
                }
            });
            
            // Функция показа уведомлений
            function showNotification(message, type) {
                const notification = document.createElement('div');
                notification.className = `notification ${type}`;
                notification.textContent = message;
                notification.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 15px 25px;
                    border-radius: 10px;
                    color: white;
                    font-weight: 600;
                    z-index: 10000;
                    animation: slideIn 0.3s ease-out;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                `;
                
                if (type === 'success') {
                    notification.style.backgroundColor = '#4CAF50';
                } else if (type === 'error') {
                    notification.style.backgroundColor = '#F44336';
                } else if (type === 'info') {
                    notification.style.backgroundColor = '#2196F3';
                }
                
                document.body.appendChild(notification);
                
                // Удаляем уведомление через 3 секунды
                setTimeout(() => {
                    notification.style.animation = 'slideOut 0.3s ease-out forwards';
                    setTimeout(() => {
                        document.body.removeChild(notification);
                    }, 300);
                }, 3000);
            }
            
            // Добавляем стили для анимации уведомлений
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
            
            // Загрузка черновика при наличии
            const savedDraft = localStorage.getItem('assignmentDraft');
            if (savedDraft) {
                const draft = JSON.parse(savedDraft);
                document.getElementById('codeInput').value = draft.code;
                document.querySelector('.text-response-area').value = draft.description;
                
                // Показываем уведомление
                showNotification(`Загружен черновик от ${draft.savedAt}`, 'info');
            }
        });
        
        // Функция открытия ресурсов
        function openResource(resource) {
            const messages = {
                'mdn': 'Открывается документация MDN в новой вкладке...',
                'validator': 'Запускается проверка синтаксиса...',
                'examples': 'Загружаются примеры кода...'
            };
            
            alert(messages[resource]);
        }