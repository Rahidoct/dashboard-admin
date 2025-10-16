document.addEventListener('DOMContentLoaded', () => {
    const illustrationPanel = document.querySelector('.illustration-panel');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const eyeOpenIcon = document.getElementById('eye-open');
    const eyeClosedIcon = document.getElementById('eye-closed');
    const eyesToTrack = document.querySelectorAll('.pupil, .orange .eye, .yellow .eye');
    const loginForm = document.getElementById('loginForm');
    const loginButton = document.getElementById('loginButton');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const successMessage = document.getElementById('successMessage');

    const setState = (state) => {
        illustrationPanel.className = 'illustration-panel';
        if (state) illustrationPanel.classList.add(state);
    };

    // --- Form Validation ---
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePassword = (password) => {
        return password.length >= 8;
    };

    const showError = (input, errorElement, message) => {
        input.classList.add('error');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    };

    const hideError = (input, errorElement) => {
        input.classList.remove('error');
        errorElement.style.display = 'none';
    };

    // --- Main Event Listeners ---

    // Typing animation trigger - aktif saat mengetik di field manapun
    const onInputHandler = () => {
        if (passwordInput.type === 'password') {
            setState('typing');
        }
    };
    emailInput.addEventListener('input', onInputHandler);
    passwordInput.addEventListener('input', onInputHandler);

    // Saat fokus pada input, set typing (kecuali password visible)
    const onFocusHandler = () => {
        if (passwordInput.type === 'password') {
            setState('typing');
        }
    };
    emailInput.addEventListener('focus', onFocusHandler);
    passwordInput.addEventListener('focus', onFocusHandler);

    // Revert to happy state on blur
    const onBlurHandler = () => {
        setTimeout(() => {
            if (document.activeElement !== emailInput && 
                document.activeElement !== passwordInput && 
                passwordInput.type === 'password') {
                setState('happy');
            }
        }, 100);
    };
    emailInput.addEventListener('blur', onBlurHandler);
    passwordInput.addEventListener('blur', onBlurHandler);

    // Password visibility toggle
    togglePasswordBtn.addEventListener('click', () => {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            setState('averting');
            eyeOpenIcon.style.display = 'none';
            eyeClosedIcon.style.display = 'block';
        } else {
            passwordInput.type = 'password';
            setState('happy');
            eyeOpenIcon.style.display = 'block';
            eyeClosedIcon.style.display = 'none';
        }
    });
    
    // Eye tracking (disabled during averting)
    document.addEventListener('mousemove', (e) => {
        if (illustrationPanel.classList.contains('averting')) return;

        const { clientX, clientY } = e;
        window.requestAnimationFrame(() => {
            eyesToTrack.forEach(eye => {
                const eyeContainer = eye.classList.contains('pupil') ? eye.parentElement : eye;
                const { left, top, width, height } = eyeContainer.getBoundingClientRect();
                const eyeCenterX = left + width / 2;
                const eyeCenterY = top + height / 2;
                const deltaX = clientX - eyeCenterX;
                const deltaY = clientY - eyeCenterY;
                const angle = Math.atan2(deltaY, deltaX);
                const radius = eye.classList.contains('pupil') ? width / 4 : 2;
                const moveX = radius * Math.cos(angle);
                const moveY = radius * Math.sin(angle);
                
                let transformString = `translate(${moveX}px, ${moveY}px)`;
                if (eye.classList.contains('pupil')) {
                    transformString = `translate(-50%, -50%) ${transformString}`;
                }
                eye.style.transform = transformString;
            });
        });
    });

    // Form validation
    emailInput.addEventListener('blur', () => {
        if (!validateEmail(emailInput.value)) {
            showError(emailInput, emailError, 'Masukkan alamat email yang valid');
        } else {
            hideError(emailInput, emailError);
        }
    });

    passwordInput.addEventListener('blur', () => {
        if (!validatePassword(passwordInput.value)) {
            showError(passwordInput, passwordError, 'Password harus terdiri dari minimal 8 karakter');
        } else {
            hideError(passwordInput, passwordError);
        }
    });

    // Form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        // Validate email
        if (!validateEmail(emailInput.value)) {
            showError(emailInput, emailError, 'Please enter a valid email address');
            isValid = false;
        } else {
            hideError(emailInput, emailError);
        }
        
        // Validate password
        if (!validatePassword(passwordInput.value)) {
            showError(passwordInput, passwordError, 'Password must be at least 8 characters');
            isValid = false;
        } else {
            hideError(passwordInput, passwordError);
        }
        
        if (isValid) {
            // Show loading state
            loginButton.classList.add('loading');
            loginButton.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Show success message
                successMessage.style.display = 'block';
                
                // Reset form
                loginForm.reset();
                loginButton.classList.remove('loading');
                loginButton.disabled = false;
                
                // Simulate redirect
                setTimeout(() => {
                    alert('Login successful! In a real app, you would be redirected now.');
                    successMessage.style.display = 'none';
                }, 2000);
            }, 1500);
        }
    });

    // Set initial state
    setState('happy');
});