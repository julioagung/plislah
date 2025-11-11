document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const togglePasswordButtons = document.querySelectorAll('.toggle-password');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const modalBackdrop = document.querySelector('.modal-backdrop');
    const notificationTitle = document.querySelector('.notification-title');
    const notificationMessage = document.querySelector('.notification-message');
    const notificationButton = document.querySelector('.notification-button');

    // Notification functions
    function showNotification(title, message) {
        notificationTitle.textContent = title;
        notificationMessage.textContent = message;
        modalBackdrop.classList.add('show');
    }

    function hideNotification() {
        modalBackdrop.classList.remove('show');
    }

    // Close notification on button click
    notificationButton.addEventListener('click', hideNotification);

    // Close notification on backdrop click
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) {
            hideNotification();
        }
    });

    // Toggle password visibility for both password fields
    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', () => {
            const input = button.previousElementSibling;
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            button.querySelector('i').classList.toggle('fa-eye');
            button.querySelector('i').classList.toggle('fa-eye-slash');
        });
    });

    // Password validation
    function validatePassword(password) {
        // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
        const minLength = password.length >= 8;
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumber = /\d/.test(password);
        
        return minLength && hasUpperCase && hasLowerCase && hasNumber;
    }

    // Handle form submission
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        const terms = document.getElementById('terms').checked;

        // Validate form
        if (!terms) {
            alert('Please accept the Terms & Conditions');
            return;
        }

        if (!validatePassword(password)) {
            showNotification('Password Requirements', 'Password must be at least 8 characters long and contain uppercase, lowercase, and numbers');
            return;
        }

        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        // Store user data (in real app, this would be sent to a server)
        const userData = {
            fullName,
            email,
            password
        };

        // For demo purposes, store users in localStorage as an array
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        // Prevent duplicate registrations for the same email
        if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
            showNotification('Registration Failed', 'An account with this email already exists. Please login or use a different email.');
            return;
        }

        users.push(userData);
        localStorage.setItem('users', JSON.stringify(users));

        // Do not auto-login. Redirect to login page so user can sign in with created account.
        showNotification('Registration Successful', 'Your account has been created. You will be redirected to the login page.');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
    });

    // Add password strength indicator
    passwordInput.addEventListener('input', () => {
        const password = passwordInput.value;
        const minLength = password.length >= 8;
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumber = /\d/.test(password);

        const strength = [minLength, hasUpperCase, hasLowerCase, hasNumber].filter(Boolean).length;
        
        // Update password input border color based on strength
        const strengthColors = ['#dc2626', '#f59e0b', '#10b981'];
        if (password.length > 0) {
            passwordInput.style.borderColor = strengthColors[strength - 2] || strengthColors[0];
        } else {
            passwordInput.style.borderColor = '';
        }
    });
});