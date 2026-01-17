// Корзина
console.log("Сайт НЬЮТОН - Курсы ЕГЭ по информатике 2025");

// Элементы DOM
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartEmpty = document.getElementById('cartEmpty');
const clearCartBtn = document.getElementById('clearCart');
const checkoutBtn = document.getElementById('checkout');
const registerBtn = document.getElementById('registerBtn');
const userEmail = document.getElementById('userEmail');
const notification = document.getElementById('notification');

// Инициализация корзины
let cart = JSON.parse(localStorage.getItem('newtonCart')) || [];

// Функция обновления счетчика корзины
function updateCartCount() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = totalCount;
    localStorage.setItem('newtonCart', JSON.stringify(cart));
}

// Функция обновления отображения корзины
function updateCartDisplay() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartTotal.textContent = '0 ₽';
        return;
    }
    
    cartEmpty.style.display = 'none';
    
    let total = 0;
    
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        
        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        cartItemElement.innerHTML = `
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
            <button class="remove-item" data-index="${index}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        cartItems.appendChild(cartItemElement);
    });
    
    cartTotal.textContent = `${total.toLocaleString()} ₽`;
    
    // Добавляем обработчики для кнопок удаления
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', (e) => {
            const index = parseInt(e.currentTarget.getAttribute('data-index'));
            removeFromCart(index);
        });
    });
}

// Функция добавления в корзину
function addToCart(name, price) {
    // Проверяем, есть ли уже такой товар в корзине
    const existingItemIndex = cart.findIndex(item => item.name === name);
    
    if (existingItemIndex !== -1) {
        // Если товар уже есть, увеличиваем количество
        cart[existingItemIndex].quantity += 1;
        showNotification(`${name} добавлен в корзину еще раз`, 'success');
    } else {
        // Если товара нет, добавляем новый
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
        showNotification(`${name} добавлен в корзину!`, 'success');
    }
    
    updateCartCount();
    updateCartDisplay();
}

// Функция удаления из корзины
function removeFromCart(index) {
    const itemName = cart[index].name;
    cart.splice(index, 1);
    updateCartCount();
    updateCartDisplay();
    showNotification(`${itemName} удален из корзины`, 'warning');
}

// Функция очистки корзины
function clearCart() {
    if (cart.length === 0) {
        showNotification('Корзина и так пуста', 'warning');
        return;
    }
    
    // Показываем сообщение о регистрации
    showNotification('Для оформления заказа сначала зарегистрируйтесь на сайте', 'warning');
}

// Функция оформления заказа
function checkout() {
    if (cart.length === 0) {
        showNotification('Корзина пуста! Добавьте товары перед оформлением заказа', 'error');
        return;
    }
    
    // Просим зарегистрироваться
    showNotification('Для оформления заказа сначала зарегистрируйтесь на сайте', 'warning');
    cartModal.style.display = 'none';
    
    // Прокручиваем к форме регистрации
    const verificationSection = document.getElementById('verification');
    if (verificationSection) {
        window.scrollTo({
            top: verificationSection.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// Обработчики событий для корзины
cartIcon.addEventListener('click', () => {
    cartModal.style.display = 'flex';
});

closeCart.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

// Закрытие корзины при клике вне ее
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

clearCartBtn.addEventListener('click', clearCart);
checkoutBtn.addEventListener('click', checkout);

// Кнопки добавления в корзину
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        const name = button.getAttribute('data-name');
        const price = parseInt(button.getAttribute('data-price'));
        
        addToCart(name, price);
    });
});

// Форма регистрации
registerBtn.addEventListener('click', () => {
    const email = userEmail.value.trim();
    
    if (!email) {
        showNotification('Пожалуйста, введите ваш email', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Пожалуйста, введите корректный email', 'error');
        return;
    }
    
    showNotification(`Спасибо за регистрацию! На адрес ${email} отправлено письмо с подтверждением. Наш менеджер свяжется с вами для оформления заказа!`, 'success');
    userEmail.value = '';
});

// Функция проверки email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Показать уведомление
function showNotification(message, type = 'info') {
    notification.textContent = message;
    notification.className = 'notification show ' + type;
    
    // Убираем уведомление через 5 секунд
    setTimeout(() => {
        notification.classList.remove('show');
    }, 5000);
}

// Плавная прокрутка к якорям
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Анимация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    console.log('Сайт "НЬЮТОН" загружен успешно');
    
    // Инициализируем корзину
    updateCartCount();
    updateCartDisplay();
    
    // Добавляем классы для анимации элементов при прокрутке
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Наблюдаем за элементами с анимацией
    document.querySelectorAll('.tariff, .review, .feature, .detail-card, .curator-card').forEach(el => {
        observer.observe(el);
    });
});