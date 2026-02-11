        document.addEventListener('DOMContentLoaded', function() {
            // Get DOM elements
            const loadingOverlay = document.getElementById('loadingOverlay');
            const loginForm = document.getElementById('loginForm');
            const successOverlay = document.getElementById('successOverlay');
            const togglePassword = document.getElementById('togglePassword');
            const passwordInput = document.getElementById('password');
            const loadingDots = document.getElementById('loadingDots');
            const continueButton = document.getElementById('continueButton');
            const submitButton = document.getElementById('submitButton');
            
            // Form validation elements
            const emailInput = document.getElementById('email');
            const passwordError = document.getElementById('passwordError');
            const emailError = document.getElementById('emailError');
            
            // Simulate loading delay
            let dotCount = 0;
            const dotsInterval = setInterval(() => {
                dotCount = (dotCount + 1) % 4;
                loadingDots.textContent = '.'.repeat(dotCount);
            }, 500);
            
            // After 3 seconds, hide skeleton and show form
            setTimeout(() => {
                loadingOverlay.classList.add('hidden');
                loginForm.classList.add('loaded');
                clearInterval(dotsInterval);
            }, 3000);
            
            // Toggle password visibility
            togglePassword.addEventListener('click', function() {
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                
                // Toggle eye icon
                const icon = this.querySelector('i');
                if (type === 'text') {
                    icon.classList.remove('fa-eye');
                    icon.classList.add('fa-eye-slash');
                } else {
                    icon.classList.remove('fa-eye-slash');
                    icon.classList.add('fa-eye');
                }
            });
            
            // Form validation
            function validateEmail(email) {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return re.test(email);
            }
            
            function validatePassword(password) {
                return password.length >= 6;
            }
            
            // Handle form submission
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form values
                const email = emailInput.value.trim();
                const password = passwordInput.value;
                const rememberMe = document.getElementById('rememberMe').checked;
                
                // Reset error states
                emailError.classList.remove('show');
                passwordError.classList.remove('show');
                emailInput.classList.remove('error');
                passwordInput.classList.remove('error');
                
                let isValid = true;
                
                // Validate email
                if (!email || !validateEmail(email)) {
                    emailError.classList.add('show');
                    emailInput.classList.add('error');
                    isValid = false;
                }
                
                // Validate password
                if (!password || !validatePassword(password)) {
                    passwordError.classList.add('show');
                    passwordInput.classList.add('error');
                    isValid = false;
                }
                
                if (isValid) {
                    // Disable submit button and show loading state
                    submitButton.disabled = true;
                    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
                    
                    // Simulate API call delay
                    setTimeout(() => {
                        // Show success overlay
                        successOverlay.classList.add('show');
                    }, 1500);
                }
            });
            
            // Handle continue button on success overlay
            continueButton.addEventListener('click', function() {
                // Reset form
                loginForm.reset();
                successOverlay.classList.remove('show');
                submitButton.disabled = false;
                submitButton.innerHTML = 'Sign In';
                
                // Show loading skeleton again after 2 seconds
                setTimeout(() => {
                    loadingOverlay.classList.remove('hidden');
                    loginForm.classList.remove('loaded');
                    
                    // Reset dots animation
                    let dotCount = 0;
                    const dotsInterval = setInterval(() => {
                        dotCount = (dotCount + 1) % 4;
                        loadingDots.textContent = '.'.repeat(dotCount);
                    }, 500);
                    
                    // After 2 seconds, show form again
                    setTimeout(() => {
                        loadingOverlay.classList.add('hidden');
                        loginForm.classList.add('loaded');
                        clearInterval(dotsInterval);
                    }, 2000);
                }, 500);
            });
            
            // Demo credentials auto-fill for testing
            emailInput.addEventListener('dblclick', function() {
                this.value = 'demo@example.com';
                passwordInput.value = 'password123';
            });
        });