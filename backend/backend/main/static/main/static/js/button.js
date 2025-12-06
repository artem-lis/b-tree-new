        // Добавление функциональности кнопкам
        document.querySelectorAll('.play-btn').forEach(button => {
            button.addEventListener('click', function() {
                alert('Функция "play" активирована!');
            });
        });

        document.querySelectorAll('.buy-btn').forEach(button => {
            button.addEventListener('click', function() {
                const productName = this.closest('.product-card').querySelector('.product-name').textContent;
                const productPrice = this.closest('.product-card').querySelector('.product-price').textContent;
                alert(`Вы добавили в корзину: ${productName} за ${productPrice}`);
            });
        });