const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

// Real-time validation
nameInput.addEventListener('input', function (event) {
    const value = event.target.value;
    const errorDiv = document.getElementById('nameError');

    if (value.length < 2) {
        errorDiv.textContent = 'Name must be at least 2 characters long';
        errorDiv.className = 'error';
    } else {
        errorDiv.textContent = 'Name looks good!';
        errorDiv.className = 'success';
    }
});

emailInput.addEventListener('input', function (event) {
    const value = event.target.value;
    const errorDiv = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(value)) {
        errorDiv.textContent = 'Please enter a valid email address';
        errorDiv.className = 'error';
    } else {
        errorDiv.textContent = 'Email looks good!';
        errorDiv.className = 'success';
    }
});

messageInput.addEventListener('input', function (event) {
    const value = event.target.value;
    const errorDiv = document.getElementById('messageError');

    if (value.length < 10) {
        errorDiv.textContent = 'Message must be at least 10 characters long';
        errorDiv.className = 'error';
    } else {
        errorDiv.textContent = 'Message looks good!';
        errorDiv.className = 'success';
    }
});

// Form submission
form.addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent default form submission

    // Check if all fields are valid
    const nameValid = nameInput.value.length >= 2;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value);
    const messageValid = messageInput.value.length >= 10;

    if (nameValid && emailValid && messageValid) {
        alert('Form submitted successfully!');
        form.reset();
        // Clear all error messages
        document.querySelectorAll('.error, .success').forEach(div => {
            div.textContent = '';
        });
    } else {
        alert('Please fix the errors before submitting');
    }
});