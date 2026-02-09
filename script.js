const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionSection = document.getElementById('question-section');
const successSection = document.getElementById('success-section');

let yesSize = 1; // Starting scale (100%)

// Function to move the "No" button AND grow the "Yes" button
noBtn.addEventListener('mouseover', () => {
    // 1. Move the No button
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // 2. Grow the Yes button
    yesSize += 0.2; // Increase scale by 20% each time
    yesBtn.style.transform = `scale(${yesSize})`;
});

// Function to show the success slide
yesBtn.addEventListener('click', () => {
    questionSection.classList.add('hidden');
    successSection.classList.remove('hidden');
});