// Show alert if error query param is present
window.addEventListener('DOMContentLoaded', function() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('error') === 'email') {
        alert('Email already exists. Please use a different email or login.');
    }
    if (params.get('error') === 'password') {
        alert('Error saving user. Please try again.');
    }
    if (params.get('error') === 'server') {
        alert('Server error. Please try again later.');
    }
});
