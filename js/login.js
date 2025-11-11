document.addEventListener('DOMContentLoaded', () => {
    // If already logged in, redirect to dashboard
    if (localStorage.getItem('isLoggedIn') === 'true') {
        window.location.href = 'index.html';
        return;
    }

    const loginForm = document.getElementById('loginForm');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.querySelector('.toggle-password');
    const notificationTitle = document.querySelector('.notification-title');
    const notificationMessage = document.querySelector('.notification-message');
    const modalBackdrop = document.querySelector('.modal-backdrop');
    const notificationButton = document.querySelector('.notification-button');
    const loginButton = document.querySelector('.login-button');

    // Notification functions
    function showNotification(title, message) {
        notificationTitle.textContent = title;
        notificationMessage.textContent = message;
        modalBackdrop.classList.add('show');
    }

    function hideNotification() {
        modalBackdrop.classList.remove('show');
    }

    // Toggle password visibility
    if (togglePassword) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            togglePassword.querySelector('i').classList.toggle('fa-eye');
            togglePassword.querySelector('i').classList.toggle('fa-eye-slash');
        });
    }

    // Handle login form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        try {
            const email = document.getElementById('email').value;
            const password = passwordInput.value;
            const remember = document.getElementById('remember').checked;

            // Disable button and show loading
            loginButton.disabled = true;
            loginButton.classList.add('loading');

            // Check stored users
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

            // Check credentials
            if (user && user.password === password) {
                // Store login data
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('currentUser', JSON.stringify(user));
                if (remember) localStorage.setItem('rememberedEmail', email);

                // Redirect to dashboard
                window.location.href = 'index.html';
                return;
            }

            // Check demo account
            if (email === 'demo@example.com' && password === 'password123') {
                const demoUser = {
                    email: 'demo@example.com',
                    fullName: 'Demo User'
                };
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('currentUser', JSON.stringify(demoUser));
                if (remember) localStorage.setItem('rememberedEmail', email);

                // Redirect to dashboard
                window.location.href = 'index.html';
                return;
            }

            // If no match found, show error
            showNotification(
                'Login Failed',
                'Incorrect email or password. Please try again.'
            );
        } catch (error) {
            showNotification(
                'Error',
                'Something went wrong. Please try again.'
            );
        } finally {
            // Re-enable the button
            loginButton.disabled = false;
            loginButton.classList.remove('loading');
        }
    });

    // Close notification on button click
    notificationButton.addEventListener('click', hideNotification);

    // Close notification on backdrop click
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) {
            hideNotification();
        }
    });

    // Check for remembered email
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        document.getElementById('email').value = rememberedEmail;
        document.getElementById('remember').checked = true;
    }
});
