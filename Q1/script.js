document.getElementById('personalize-btn').addEventListener('click', function() {
  const userName = prompt("Please enter your name:");

  if (userName && userName.trim() !== "") {
    const greetingText = document.getElementById('greeting-text');
    const cardMessage = document.getElementById('card-message');
    const card = document.getElementById('card');

    greetingText.textContent = `Hello, ${userName}!`;
    cardMessage.textContent = "Have a Nice Day!";
    card.style.backgroundColor = '#cceeff';  // Change background color
    greetingText.style.color = '#003366';    // Change greeting text color
  }
});
