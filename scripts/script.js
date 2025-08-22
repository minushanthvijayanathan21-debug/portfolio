document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault();
  
  // Get form values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;
  
  // Log to console (for testing)
  console.log({ name, email, subject, message });
  
  // Show success message
  document.getElementById('successMessage').classList.remove('hidden');
  document.getElementById('contactForm').reset();
  
  // Hide message after 3 seconds
  setTimeout(() => {
    document.getElementById('successMessage').classList.add('hidden');
  }, 3000);
});