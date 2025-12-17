document.addEventListener('DOMContentLoaded', function() {
    const resultDiv = document.getElementById('result');
    const btnUsers = document.getElementById('loadUsers');
    const btnPosts = document.getElementById('loadPosts');

    // Функция для отображения ошибки
    function showError(message) {
        resultDiv.innerHTML = `<p style="color: red;">Ошибка: ${message}</p>`;
    }

    // Функция для загрузки пользователей
    async function loadUsers() {
        try {
            resultDiv.innerHTML = '<p>Загрузка пользователей...</p>';
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            
            if (!response.ok) {
                throw new Error(`Ошибка HTTP: ${response.status}`);
            }
            
            const users = await response.json();
            displayUsers(users);
        } catch (error) {
            showError(error.message);
        }
    }

    // Функция для отображения пользователей
    function displayUsers(users) {
        let html = '<h2>👥 Пользователи:</h2>';
        users.forEach(user => {
            html += `
                <div class="user">
                    <h3>${user.name}</h3>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Город:</strong> ${user.address.city}</p>
                </div>
            `;
        });
        resultDiv.innerHTML = html;
    }

    // Функция для загрузки постов
    async function loadPosts() {
        try {
            resultDiv.innerHTML = '<p>Загрузка постов...</p>';
            const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
            
            if (!response.ok) {
                throw new Error(`Ошибка HTTP: ${response.status}`);
            }
            
            const posts = await response.json();
            displayPosts(posts);
        } catch (error) {
            showError(error.message);
        }
    }

    // Функция для отображения постов
    function displayPosts(posts) {
        let html = '<h2>📝 Посты:</h2>';
        posts.forEach(post => {
            html += `
                <div class="post">
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                </div>
            `;
        });
        resultDiv.innerHTML = html;
    }

    // Назначение обработчиков кнопок
    btnUsers.addEventListener('click', loadUsers);
    btnPosts.addEventListener('click', loadPosts);

    // Автоматическая загрузка пользователей при старте (опционально)
    // loadUsers();
});