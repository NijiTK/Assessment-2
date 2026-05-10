// This connects our script to the form in the HTML
const myForm = document.getElementById('regForm');

myForm.addEventListener('submit', function(event) {
    // Stop the form from refreshing the page automatically
    event.preventDefault();

    // Get the values from the input fields
    const nameValue = document.getElementById('name').value;
    const emailValue = document.getElementById('email').value;
    const passValue = document.getElementById('pass').value;
    const confirmValue = document.getElementById('confirmPass').value;
    const ageValue = document.getElementById('age').value;

    // --- 1. FULL NAME VALIDATION ---
    // Split the name by spaces and check if there are at least 2 words
    const nameWords = nameValue.trim().split(" ");
    if (nameValue === "" || nameWords.length < 2) {
        alert("Please enter your full name (at least two words).");
        return; // Stops the function here if there's an error
    }

    // --- 2. EMAIL VALIDATION ---
    // A simple check to see if it contains '@' and '.'
    if (emailValue.indexOf("@") === -1 || emailValue.indexOf(".") === -1) {
        alert("Please enter a valid email address.");
        return;
    }

    // --- 3. PASSWORD VALIDATION ---
    // Check length
    if (passValue.length < 8) {
        alert("Password must be at least 8 characters long.");
        return;
    }

    // Check for Uppercase, Number, and Special Character
    // We use a simple 'test' to see if the string matches a pattern
    const hasUpper = /[A-Z]/.test(passValue);
    const hasNumber = /[0-9]/.test(passValue);
    const hasSpecial = /[!@#$%^&*]/.test(passValue);

    if (!hasUpper || !hasNumber || !hasSpecial) {
        alert("Password needs: 1 uppercase letter, 1 number, and 1 special character (!@#$%^&*)");
        return;
    }

    // --- 4. CONFIRM PASSWORD ---
    if (passValue !== confirmValue) {
        alert("Passwords do not match!");
        return;
    }

    // --- 5. AGE VALIDATION ---
    if (ageValue < 18) {
        alert("You must be at least 18 years old.");
        return;
    }

    // SUCCESS MESSAGE
    alert("Form submitted successfully! Welcome, " + nameWords[0]);
});