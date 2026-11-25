document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('toggle-password-btn');
    const eyeIcon = document.getElementById('eye-icon');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const spinner = submitBtn.querySelector('.spinner');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    const toastIcon = document.getElementById('toast-icon');

    // Forgot password modal elements
    const forgotPasswordLink = document.getElementById('forgot-password');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalClose = document.getElementById('modal-close');
    const resetForm = document.getElementById('reset-form');
    const resetEmail = document.getElementById('reset-email');
    const resetSubmitBtn = document.getElementById('reset-submit-btn');

    // Social login buttons
    const googleLogin = document.getElementById('google-login');
    const githubLogin = document.getElementById('github-login');
    const signupLink = document.getElementById('signup-link');

    // Toggle Password Visibility
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        if (type === 'text') {
            eyeIcon.classList.remove('fa-eye');
            eyeIcon.classList.add('fa-eye-slash');
        } else {
            eyeIcon.classList.remove('fa-eye-slash');
            eyeIcon.classList.add('fa-eye');
        }
    });

    // Form Validation Helper
    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    const setError = (inputGroupElement, isError) => {
        if (isError) {
            inputGroupElement.classList.add('error');
        } else {
            inputGroupElement.classList.remove('error');
        }
    };

    // Live validation
    emailInput.addEventListener('input', () => {
        const group = emailInput.closest('.input-group');
        if (emailInput.value.trim() === '' || validateEmail(emailInput.value)) {
            setError(group, false);
        }
    });

    passwordInput.addEventListener('input', () => {
        const group = passwordInput.closest('.input-group');
        if (passwordInput.value.length === 0 || passwordInput.value.length >= 6) {
            setError(group, false);
        }
    });

    // Show Toast Notification
    const showToast = (message, type = 'success') => {
        toastMessage.textContent = message;
        if (type === 'success') {
            toastIcon.className = 'fa-solid fa-circle-check';
            toastIcon.style.color = 'var(--accent)';
        } else {
            toastIcon.className = 'fa-solid fa-circle-exclamation';
            toastIcon.style.color = 'var(--error)';
        }
        
        toast.classList.remove('hidden');

        setTimeout(() => {
            toast.classList.add('hidden');
        }, 4000);
    };

    // Handle Login Submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const emailGroup = emailInput.closest('.input-group');
        const passwordGroup = passwordInput.closest('.input-group');

        let isValid = true;

        if (!validateEmail(email)) {
            setError(emailGroup, true);
            isValid = false;
        } else {
            setError(emailGroup, false);
        }

        if (password.length < 6) {
            setError(passwordGroup, true);
            isValid = false;
        } else {
            setError(passwordGroup, false);
        }

        if (isValid) {
            // Show Loading State
            btnText.classList.add('hidden');
            spinner.classList.remove('hidden');
            submitBtn.disabled = true;

            // Simulate server authentication
            setTimeout(() => {
                btnText.classList.remove('hidden');
                spinner.classList.add('hidden');
                submitBtn.disabled = false;

                showToast('Login successful! Welcome back to Qwell.');
                
                // Clear password or simulate redirect after 1.5s
                setTimeout(() => {
                    // e.g. window.location.href = '/dashboard.html';
                }, 1500);
            }, 1200);
        }
    });

    // Forgot Password Modal Interactions
    forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();
        modalBackdrop.classList.remove('hidden');
        resetEmail.value = emailInput.value; // prefill if typed
        resetEmail.focus();
    });

    const closeModal = () => {
        modalBackdrop.classList.add('hidden');
    };

    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modalBackdrop.classList.contains('hidden')) {
            closeModal();
        }
    });

    // Reset Password Form Submission
    resetForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = resetEmail.value.trim();

        if (validateEmail(email)) {
            const btn = resetSubmitBtn.querySelector('.btn-text');
            const spin = resetSubmitBtn.querySelector('.spinner');
            
            btn.classList.add('hidden');
            spin.classList.remove('hidden');
            resetSubmitBtn.disabled = true;

            setTimeout(() => {
                btn.classList.remove('hidden');
                spin.classList.add('hidden');
                resetSubmitBtn.disabled = false;
                closeModal();
                showToast(`Password reset link sent to ${email}`);
                resetForm.reset();
            }, 1000);
        } else {
            showToast('Please enter a valid email address.', 'error');
        }
    });

    // Social and Signup click simulation
    googleLogin.addEventListener('click', () => {
        showToast('Connecting with Google...');
    });

    githubLogin.addEventListener('click', () => {
        showToast('Connecting with GitHub...');
    });

    signupLink.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Redirecting to Qwell registration...');
    });
});
