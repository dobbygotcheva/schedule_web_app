/**
 * Authentication and Form Validation Module
 * Handles registration, login, and form validation
 */

// Store original window.onload if it exists
var originalOnLoad = window.onload;

// Initialize authentication handlers when DOM is ready
window.onload = function() {
    if (originalOnLoad) {
        originalOnLoad();
    }
    initAuth();
    updateAuthNav();
};

/**
 * Update authentication navigation based on login status
 */
function updateAuthNav() {
    var authNav = document.getElementById("authNav");
    if (!authNav) return;
    
    var currentUser = localStorage.getItem("currentUser");
    
    if (currentUser) {
        // User is logged in
        var userDataStr = localStorage.getItem("user_" + currentUser);
        var userData = userDataStr ? JSON.parse(userDataStr) : null;
        var userName = userData ? (userData.firstName + " " + userData.lastName) : currentUser;
        
        authNav.innerHTML = '<span id="userInfo">Welcome, ' + userName + '</span>' +
                           '<button id="logoutBtn" onclick="handleLogout()">Logout</button>';
    } else {
        // User is not logged in
        authNav.innerHTML = '<a href="#" id="loginLinkNav" title="login">Login</a>' +
                           '<a href="#" id="registerLinkNav" title="register">Register</a>';
        
        // Add event handlers for auth navigation links
        var loginLinkNav = document.getElementById("loginLinkNav");
        var registerLinkNav = document.getElementById("registerLinkNav");
        
        if (loginLinkNav) {
            addEventHandler(loginLinkNav, "click", function(e) {
                e.preventDefault();
                loadContent("login");
            });
        }
        
        if (registerLinkNav) {
            addEventHandler(registerLinkNav, "click", function(e) {
                e.preventDefault();
                loadContent("register");
            });
        }
    }
}

/**
 * Handle logout
 */
function handleLogout() {
    if (confirm("Are you sure you want to logout?")) {
        localStorage.removeItem("currentUser");
        localStorage.removeItem("rememberMe");
        updateAuthNav();
        
        // Reload welcome content
        var welcomeRequest = createRequest();
        if (welcomeRequest != null) {
            welcomeRequest.onreadystatechange = function() {
                if (welcomeRequest.readyState == 4 && welcomeRequest.status == 200) {
                    document.getElementById("content").innerHTML = welcomeRequest.responseText;
                }
            };
            welcomeRequest.open("GET", "welcome.html", true);
            welcomeRequest.send(null);
        }
        
        alert("You have been logged out successfully.");
    }
}

/**
 * Initialize authentication forms and handlers
 */
function initAuth() {
    // Registration form handling
    var registerForm = document.getElementById("registerForm");
    if (registerForm) {
        addEventHandler(registerForm, "submit", validateRegistrationForm);
        
        // Real-time validation on input
        var firstName = document.getElementById("firstName");
        var lastName = document.getElementById("lastName");
        var email = document.getElementById("email");
        var phone = document.getElementById("phone");
        var password = document.getElementById("password");
        var confirmPassword = document.getElementById("confirmPassword");
        
        if (firstName) addEventHandler(firstName, "blur", function() { validateName("firstName", "firstNameError"); });
        if (lastName) addEventHandler(lastName, "blur", function() { validateName("lastName", "lastNameError"); });
        if (email) addEventHandler(email, "blur", function() { validateEmail("email", "emailError"); });
        if (phone) addEventHandler(phone, "blur", function() { validatePhone("phone", "phoneError"); });
        if (password) addEventHandler(password, "blur", function() { validatePassword("password", "passwordError"); });
        if (confirmPassword) addEventHandler(confirmPassword, "blur", function() { validatePasswordMatch(); });
        
        // Link to login page
        var loginLink = document.getElementById("loginLink");
        if (loginLink) {
            addEventHandler(loginLink, "click", function(e) {
                e.preventDefault();
                loadContent("login");
            });
        }
    }
    
    // Login form handling
    var loginForm = document.getElementById("loginForm");
    if (loginForm) {
        addEventHandler(loginForm, "submit", validateLoginForm);
        
        // Real-time validation
        var loginEmail = document.getElementById("loginEmail");
        var loginPassword = document.getElementById("loginPassword");
        
        if (loginEmail) addEventHandler(loginEmail, "blur", function() { validateEmail("loginEmail", "loginEmailError"); });
        if (loginPassword) addEventHandler(loginPassword, "blur", function() { validateLoginPassword("loginPassword", "loginPasswordError"); });
        
        // Link to registration page
        var registerLink = document.getElementById("registerLink");
        if (registerLink) {
            addEventHandler(registerLink, "click", function(e) {
                e.preventDefault();
                loadContent("register");
            });
        }
        
        // Forgot password link
        var forgotPasswordLink = document.getElementById("forgotPasswordLink");
        if (forgotPasswordLink) {
            addEventHandler(forgotPasswordLink, "click", function(e) {
                e.preventDefault();
                alert("Password reset functionality coming soon! Please contact support.");
            });
        }
    }
}

/**
 * Validate registration form on submit
 */
function validateRegistrationForm(e) {
    e.preventDefault();
    
    var isValid = true;
    
    // Validate all fields
    isValid = validateName("firstName", "firstNameError") && isValid;
    isValid = validateName("lastName", "lastNameError") && isValid;
    isValid = validateEmail("email", "emailError") && isValid;
    isValid = validatePhone("phone", "phoneError") && isValid;
    isValid = validatePassword("password", "passwordError") && isValid;
    isValid = validatePasswordMatch() && isValid;
    
    // Validate terms checkbox
    var terms = document.getElementById("terms");
    var termsError = document.getElementById("termsError");
    if (!terms || !terms.checked) {
        isValid = false;
        if (termsError) {
            termsError.textContent = "You must agree to the Terms and Conditions";
            termsError.style.display = "block";
        }
    } else {
        if (termsError) {
            termsError.textContent = "";
            termsError.style.display = "none";
        }
    }
    
    if (isValid) {
        // Store user data in localStorage (simulating registration)
        var userData = {
            firstName: document.getElementById("firstName").value,
            lastName: document.getElementById("lastName").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            experience: document.getElementById("experience").value,
            registered: new Date().toISOString()
        };
        
        // Store password (in production, this should be hashed on the server)
        localStorage.setItem("user_" + userData.email, JSON.stringify(userData));
        localStorage.setItem("password_" + userData.email, document.getElementById("password").value);
        localStorage.setItem("currentUser", userData.email);
        
        // Update auth navigation
        updateAuthNav();
        
        // Show success message and redirect
        alert("Registration successful! Welcome to Yoga for Programmers!");
        window.location.href = "classes.html";
    }
    
    return false;
}

/**
 * Validate login form on submit
 */
function validateLoginForm(e) {
    e.preventDefault();
    
    var email = document.getElementById("loginEmail").value.trim();
    var password = document.getElementById("loginPassword").value;
    var emailError = document.getElementById("loginEmailError");
    var passwordError = document.getElementById("loginPasswordError");
    
    var isValid = true;
    
    // Validate email format
    if (!validateEmail("loginEmail", "loginEmailError")) {
        isValid = false;
    }
    
    // Validate password is not empty
    if (!validateLoginPassword("loginPassword", "loginPasswordError")) {
        isValid = false;
    }
    
    if (isValid) {
        // Check if user exists in localStorage
        var userDataStr = localStorage.getItem("user_" + email);
        var storedPassword = localStorage.getItem("password_" + email);
        
        if (!userDataStr) {
            isValid = false;
            if (emailError) {
                emailError.textContent = "No account found with this email address";
                emailError.style.display = "block";
            }
        } else if (storedPassword !== password) {
            isValid = false;
            if (passwordError) {
                passwordError.textContent = "Incorrect password";
                passwordError.style.display = "block";
            }
        } else {
            // Successful login
            localStorage.setItem("currentUser", email);
            
            // Check remember me
            var rememberMe = document.getElementById("rememberMe");
            if (rememberMe && rememberMe.checked) {
                localStorage.setItem("rememberMe", "true");
            }
            
            // Update auth navigation
            updateAuthNav();
            
            alert("Login successful! Welcome back!");
            window.location.href = "classes.html";
        }
    }
    
    return false;
}

/**
 * Validate name field (first or last name)
 */
function validateName(fieldId, errorId) {
    var field = document.getElementById(fieldId);
    var error = document.getElementById(errorId);
    var value = field.value.trim();
    
    if (!value) {
        if (error) {
            error.textContent = "This field is required";
            error.style.display = "block";
        }
        return false;
    }
    
    if (value.length < 2) {
        if (error) {
            error.textContent = "Name must be at least 2 characters";
            error.style.display = "block";
        }
        return false;
    }
    
    if (!/^[a-zA-Z\s'-]+$/.test(value)) {
        if (error) {
            error.textContent = "Name can only contain letters, spaces, hyphens, and apostrophes";
            error.style.display = "block";
        }
        return false;
    }
    
    if (error) {
        error.textContent = "";
        error.style.display = "none";
    }
    return true;
}

/**
 * Validate email address
 */
function validateEmail(fieldId, errorId) {
    var field = document.getElementById(fieldId);
    var error = document.getElementById(errorId);
    var value = field.value.trim();
    
    if (!value) {
        if (error) {
            error.textContent = "Email is required";
            error.style.display = "block";
        }
        return false;
    }
    
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
        if (error) {
            error.textContent = "Please enter a valid email address";
            error.style.display = "block";
        }
        return false;
    }
    
    if (error) {
        error.textContent = "";
        error.style.display = "none";
    }
    return true;
}

/**
 * Validate phone number
 */
function validatePhone(fieldId, errorId) {
    var field = document.getElementById(fieldId);
    var error = document.getElementById(errorId);
    var value = field.value.trim();
    
    if (!value) {
        if (error) {
            error.textContent = "Phone number is required";
            error.style.display = "block";
        }
        return false;
    }
    
    // Remove common formatting characters
    var cleaned = value.replace(/[\s\-\(\)\.]/g, '');
    
    // Check if it's a valid phone number (10 digits, optionally with country code)
    if (!/^(\+?\d{1,3})?[\d]{10}$/.test(cleaned)) {
        if (error) {
            error.textContent = "Please enter a valid phone number (e.g., 123-456-7890)";
            error.style.display = "block";
        }
        return false;
    }
    
    if (error) {
        error.textContent = "";
        error.style.display = "none";
    }
    return true;
}

/**
 * Validate password strength
 */
function validatePassword(fieldId, errorId) {
    var field = document.getElementById(fieldId);
    var error = document.getElementById(errorId);
    var value = field.value;
    
    if (!value) {
        if (error) {
            error.textContent = "Password is required";
            error.style.display = "block";
        }
        return false;
    }
    
    if (value.length < 8) {
        if (error) {
            error.textContent = "Password must be at least 8 characters long";
            error.style.display = "block";
        }
        return false;
    }
    
    if (!/[A-Z]/.test(value)) {
        if (error) {
            error.textContent = "Password must contain at least one uppercase letter";
            error.style.display = "block";
        }
        return false;
    }
    
    if (!/[a-z]/.test(value)) {
        if (error) {
            error.textContent = "Password must contain at least one lowercase letter";
            error.style.display = "block";
        }
        return false;
    }
    
    if (!/[0-9]/.test(value)) {
        if (error) {
            error.textContent = "Password must contain at least one number";
            error.style.display = "block";
        }
        return false;
    }
    
    if (error) {
        error.textContent = "";
        error.style.display = "none";
    }
    return true;
}

/**
 * Validate password match
 */
function validatePasswordMatch() {
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;
    var error = document.getElementById("confirmPasswordError");
    
    if (!confirmPassword) {
        if (error) {
            error.textContent = "Please confirm your password";
            error.style.display = "block";
        }
        return false;
    }
    
    if (password !== confirmPassword) {
        if (error) {
            error.textContent = "Passwords do not match";
            error.style.display = "block";
        }
        return false;
    }
    
    if (error) {
        error.textContent = "";
        error.style.display = "none";
    }
    return true;
}

/**
 * Validate login password (just check it's not empty)
 */
function validateLoginPassword(fieldId, errorId) {
    var field = document.getElementById(fieldId);
    var error = document.getElementById(errorId);
    var value = field.value;
    
    if (!value) {
        if (error) {
            error.textContent = "Password is required";
            error.style.display = "block";
        }
        return false;
    }
    
    if (error) {
        error.textContent = "";
        error.style.display = "none";
    }
    return true;
}

/**
 * Load content via AJAX (for switching between login/register)
 */
function loadContent(page) {
    var request = createRequest();
    if (request == null) {
        alert("Unable to load page");
        return;
    }
    
    request.onreadystatechange = function() {
        if (request.readyState == 4 && request.status == 200) {
            document.getElementById("content").innerHTML = request.responseText;
            // Re-initialize auth handlers for the new content
            initAuth();
            updateAuthNav();
        }
    };
    
    request.open("GET", page + ".html", true);
    request.send(null);
}

